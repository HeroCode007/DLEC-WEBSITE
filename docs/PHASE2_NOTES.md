# DLEC Website 3.0 — Phase 2 notes (visibility and speed)

All work is on branch `3.0`, on top of Phase 1 (`968c585`). Nothing was
merged to `main` and no pull request was opened.

## 1. Every page is now real HTML

`npm run build` now does three steps:

1. `vite build`: the normal browser bundle.
2. `vite build --ssr entry-server.tsx --outDir dist-ssr`: a server copy of the app.
3. `node prerender.mjs`: renders every public page to `dist/<path>/index.html`
   with its own title, description, canonical, Open Graph and Twitter tags and
   JSON-LD, writes `dist/404.html`, and generates `dist/sitemap.xml` with a
   `lastmod` per page (from the last git commit that touched the page's file).

The browser then hydrates that HTML instead of building the page from
nothing. Google, WhatsApp and Facebook previews all see the right tags
without running JavaScript.

- The page list lives in `pages.ts` (path, title, description, breadcrumb).
  Add a page there and it is prerendered and added to the sitemap.
- `npm run build:spa` is the old single-step build, kept for emergencies.
- **Vercel must run `npm run build`** (the default for this project unless
  someone set a custom build command in Vercel's settings). If the deployed
  page source of `/about` has an empty `<div id="root"></div>`, the
  prerender step didn't run.
- `public/sitemap.xml` was removed; the sitemap is generated at build time.

### StackCP (Apache) build

The StackCP build (without `VITE_PUBLIC_ONLY`) also gets the prerendered
files. Apache serves `/about/index.html` for `/about/` but for `/about`
(no slash) it usually redirects to `/about/` first. If the old `.htaccess`
sends every URL to `index.html`, it should be changed to "serve the file
or folder if it exists, otherwise index.html", or the prerendered pages
won't be used there.

## 2. Renamed service URLs

| Old URL | New URL |
|---|---|
| `/services/line-length-calibration` | `/services/pressure-calibration` |
| `/services/construction-calibration` | `/services/glassware-calibration` |

Both old URLs return a **301** to the new ones (`vercel.json`). Links,
canonicals and the sitemap use the new URLs. The page files were renamed to
`PressureCalibration.tsx` and `GlasswareCalibration.tsx`.

`vercel.json` also sets `trailingSlash: false` and no longer sends every
unknown URL to the home page, so a wrong URL now gets the real 404 page
with a 404 status.

## 3. Speed

- Each page is its own JavaScript chunk (`React.lazy`). The main bundle went
  from 493 kB to 336 kB (139 kB to 111 kB gzipped).
- `react-helmet` replaced with `react-helmet-async` (needed for prerendering).
- AOS removed; scroll animations use Framer Motion through `Reveal.tsx`, and
  respect the visitor's "reduce motion" setting.
- Logo: `public/images/dlec-logo.png`, 9.5 kB at 192 px high (was a large PNG
  from i.postimg.cc). The old `public/dleclogo.png` is kept for old links.
- Client logos and the customer sheet are WebP/AVIF with width and height,
  lazy-loaded.
- Page hero photos load first (`fetchpriority="high"`) with a preconnect to
  i.postimg.cc. **They are still hosted on i.postimg.cc**: that host could not
  be reached from the build machine. See `images-src/README.md` for how to
  self-host them once the originals are added.
- Hashed files under `/assets/` are cached for a year on Vercel.

## 4. Security headers (Vercel)

Set for every URL in `vercel.json`:

| Header | Value |
|---|---|
| Content-Security-Policy | own files only, plus `https://i.postimg.cc` (images), `https://formspree.io` (quote form), `https://www.google.com` (map on Contact) |
| X-Frame-Options | `DENY` (also `frame-ancestors 'none'` in the CSP) |
| X-Content-Type-Options | `nosniff` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | camera, microphone, location, payment and USB off |

WhatsApp, phone and Facebook links are normal links and need nothing in the
CSP. **If anything new is added (analytics, a chat widget, fonts from
Google, a video embed), its domains must be added to the CSP or it will be
blocked.** For analytics:

- GA4: add `https://www.googletagmanager.com` to `script-src`, and
  `https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com` to `connect-src`.
- Plausible: add `https://plausible.io` to `script-src` and `connect-src`.

These headers apply on Vercel only. StackCP would need the same in `.htaccess`.

## 5. Privacy Policy and Terms of Use

New pages at `/privacy-policy` and `/terms`, linked from the footer and from
the quote form's consent line. They describe only what the site does today:
the quote form goes through Formspree to DLEC's email, the Contact page map
is a Google Maps embed, the host keeps normal server logs, and the site sets
no cookies of its own and runs no analytics.

**DLEC should review both before going live**; the text is marked
`TODO(DLEC review)` in `PrivacyPolicyPage.tsx` and `TermsPage.tsx`. If
analytics is turned on, the privacy page's "no analytics" line must change.

## 6. Search data (JSON-LD)

- `index.html` LocalBusiness now has `@id`, `logo`, `geo`, `hasMap`,
  `openingHours` and `sameAs` (Facebook; LinkedIn once set).
- Every service page has a `Service` block (with DLEC as provider, area
  Lahore) and a `BreadcrumbList` (Home > page). About, Contact, Privacy and
  Terms have breadcrumbs too.
- The map coordinates (31.4193482, 74.2786456) were taken from the pin in
  DLEC's own Google Maps link in `siteConfig.ts`.

Left out on purpose because DLEC hasn't given them: `priceRange`, a
LinkedIn URL (`CONTACT.linkedinUrl` is empty), founding year, and an FAQ
block (needs real questions and answers from DLEC).

## 7. Analytics

`analytics.ts` is in place but **off**. Set `ANALYTICS` in `siteConfig.ts`
to `{ provider: 'ga4', id: 'G-…' }` or `{ provider: 'plausible', id: 'directlineeng.com' }`.
It then loads that provider's script and sends:

- `quote_form_submit` (with the service and whether it went by email or WhatsApp)
- `call_click` (any `tel:` link)
- `whatsapp_click` (any wa.me link)

Remember the CSP change in section 4 and the privacy page change in section 5.

## 8. Checks

- `VITE_PUBLIC_ONLY=true npm run build` passes and prerenders 16 pages;
  the full StackCP `vite build` passes.
- TypeScript errors went from 41 to 25 (some old ones disappeared with the
  react-helmet change); ESLint is unchanged at 25. None are new.
- Every prerendered page hydrates in a browser-like test (jsdom) with no
  mismatch.

## Open items that need DLEC or Saif

1. GA4 or Plausible, and the ID.
2. Original hero photos (or permission to copy them from i.postimg.cc) to
   self-host.
3. LinkedIn page URL, and whether to show a price range.
4. FAQ questions and answers, if an FAQ section is wanted.
5. Confirm the map pin coordinates are the office.
6. Review of the Privacy Policy and Terms text.
7. Logo as SVG from the brand files (would be sharper and smaller).
8. On the Vercel preview: view the source of `/about` (should contain the
   page text), open both old service URLs (should land on the new ones), and
   open a made-up URL (should show the 404 page).
