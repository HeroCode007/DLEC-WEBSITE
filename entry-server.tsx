// Server entry used only at build time by prerender.mjs. It renders one URL of
// the public site to HTML, together with the <head> tags each page sets
// through Seo.tsx (react-helmet-async).
import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { Writable } from 'node:stream';
import { AppRoutes } from './App';

export { ALL_PAGES } from './pages';
export { SITE_URL } from './siteConfig';

export function render(url: string): Promise<{ html: string; head: string }> {
  const helmetContext: { helmet?: HelmetServerState } = {};

  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new Writable({
      write(chunk, _enc, cb) {
        html += chunk.toString();
        cb();
      },
    });
    sink.on('finish', () => {
      const h = helmetContext.helmet;
      const head = h
        ? [h.title, h.meta, h.link, h.script].map((part) => part.toString()).filter(Boolean).join('\n    ')
        : '';
      resolve({ html, head });
    });

    const stream = renderToPipeableStream(
      <StrictMode>
        <HelmetProvider context={helmetContext}>
          <StaticRouter location={url}>
            <AppRoutes publicOnly />
          </StaticRouter>
        </HelmetProvider>
      </StrictMode>,
      {
        // Wait for every lazy page chunk so the HTML is complete.
        onAllReady() {
          stream.pipe(sink);
        },
        onShellError: reject,
        onError(err) {
          reject(err);
        },
      },
    );
  });
}
