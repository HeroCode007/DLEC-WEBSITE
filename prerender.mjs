// Build step 3 of 3 (see "build" in package.json):
//   1. vite build                       -> dist/ (the browser app)
//   2. vite build --ssr entry-server    -> dist-ssr/ (a Node copy, build only)
//   3. node prerender.mjs               -> one static HTML file per page + sitemap
//
// Every page in pages.ts is rendered to dist/<path>/index.html with its own
// title, description, canonical and link-preview tags already in the HTML, so
// Google, WhatsApp and LinkedIn see them without running JavaScript. The
// browser then hydrates the same markup. The 404 page goes to dist/404.html.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const publicOnly = process.env.VITE_PUBLIC_ONLY === 'true';

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const DEFAULTS = /<!--seo-defaults-->[\s\S]*?<!--\/seo-defaults-->/;
if (!DEFAULTS.test(template)) throw new Error('index.html is missing the <!--seo-defaults--> block');
if (!template.includes('<div id="root"></div>')) throw new Error('index.html is missing <div id="root"></div>');

const { render, ALL_PAGES, SITE_URL } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const outFile = (p) => (p === '/' ? 'index.html' : p === '/404' ? '404.html' : `${p.slice(1)}/index.html`);

for (const page of ALL_PAGES) {
  const { html, head } = await render(page.path);
  if (!head.includes('<title')) throw new Error(`No <title> rendered for ${page.path}`);
  const doc = template
    .replace(DEFAULTS, head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const file = path.join(dist, outFile(page.path));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, doc);
  console.log(`prerendered ${page.path.padEnd(48)} -> dist/${outFile(page.path)}`);
}

// Sitemap with lastmod = date of the last commit that touched the page's file
// (falls back to today when git history isn't available, e.g. a shallow clone).
const today = new Date().toISOString().slice(0, 10);
const lastmod = (file) => {
  try {
    const d = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { cwd: root, encoding: 'utf8' }).trim();
    return d || today;
  } catch {
    return today;
  }
};
const entries = ALL_PAGES.filter((p) => !p.noindex).map((p) => ({
  loc: p.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${p.path}`,
  lastmod: lastmod(p.source),
  priority: p.path === '/' ? '1.00' : p.path === '/contact' ? '0.90' : p.path.startsWith('/services/') || p.path === '/about' ? '0.80' : '0.30',
}));
// The certificate check page exists only in the full (non-Vercel) build.
if (!publicOnly) entries.push({ loc: `${SITE_URL}/certificate`, lastmod: lastmod('CertificateVerifyPage.tsx'), priority: '0.60' });

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <priority>${e.priority}</priority>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
console.log(`sitemap.xml: ${entries.length} URLs`);

fs.rmSync(ssrDir, { recursive: true, force: true });
