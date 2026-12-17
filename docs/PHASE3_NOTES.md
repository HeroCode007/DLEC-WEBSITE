# Phase 3 notes: design overhaul

Branch `3.0`. Nothing here is on the live site until `3.0` is merged.

## What changed

**Design system**
- Colors taken from the DLEC logo (navy ~#384898, red ~#f03838), tuned for
  contrast and set as Tailwind tokens in `tailwind.config.js`:
  - `brand` (navy), main shade `brand-700` = **#2d3b86**, darkest `brand-950` = #121836
  - `accent` (red), main shade `accent-600` = **#d12b2b**, used for "Get a Quote"
  - neutrals: Tailwind `slate` (the `gray-*` classes now map to slate)
  - `whatsapp` = #128c4b (WhatsApp buttons, dark enough for white text)
- Fonts, self-hosted (the CSP allows only same-origin fonts):
  **Space Grotesk** for headings, **Inter** for body text
  (`@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`).
- One icon set: Lucide. Emoji icons and the doubled hero icons are gone.
- Shared building blocks in `index.css` (`.btn-*`, `.card`, `.section`,
  `.eyebrow`, `.h-display`, `.h-section`, `.lead`, `.container-site`) and in
  `components/`: `PageHero`, `HomeHero`, `ServiceCard`, `CTABanner`,
  `StatBar`, `CountUp`, `FAQ`, `ProcessSteps`, `CertBadge`, `LogoWall`,
  `SectionHeading`, `SpotlightCard`, `Gauge`, `MobileActionBar`.
- `services.ts` now carries a short name, summary, Lucide icon and group for
  each of the 10 services (same ids, names and URLs as before).

**Homepage** (`HomePage.tsx`, content in `homeContent.tsx`), 10 sections:
1. Hero: promise, Get a Quote + WhatsApp, phone and hours, photo with an
   animated calibration dial
2. Trust bar: ISO 9001:2015 badge and counters (100+ clients, 20+ years, 10 disciplines)
3. Services grid: all 10, grouped cards with hover effects
4. How it works: Request a quote, Pickup or on-site visit, Calibrate, Certificate
5. Industries: pharma, food & beverage, textiles & packaging, steel & cement,
   energy & automotive, construction (each shows clients from the logo list)
6. Client logo wall: two moving rows, grayscale to color on hover, "a selection of 100+"
7. Testimonials: built, **hidden** until DLEC gives real quotes
8. Certificates: ISO 9001:2015 (held), ISO/IEC 17025 (in progress),
   traceable to PCSIR and NPL; certificate scans and the verify link wait on DLEC
9. FAQ: 7 questions answered only from confirmed facts (DLEC to review)
10. Final call-to-action band

Removed from 2.0's homepage: the "What Sets DLEC Apart" block and the
on-site/lab banner (their points now live in the hero, process and FAQ).

**Navigation**
- Header: shorter, shrinks on scroll, Services mega-menu (centred under the header, opens on hover or click) grouped into
  Thermal & Fluid, Mechanical & Laboratory, Electrical & Environmental;
  "Get a Quote" button; click-to-call on mobile; full-height mobile menu;
  skip link to the main content; Escape closes menus.
- Sticky mobile bar (phones and tablets): Call, WhatsApp, Get a Quote.
- Footer: navy, readable contrast, columns for brand + certifications,
  services, company links, contact and hours.
- "Get a Quote" appears in a few set places only: the header button
  (desktop), the sticky bar (phones), the page hero and the final band.
- "Get a Quote" links go to `/contact#quote`; from a service page they go to
  `/contact?service=<id>#quote` and the form opens with that service chosen.

**Other pages**
- All 10 service pages, About and Contact use the shared `PageHero` and
  `CTABanner`, brand colors and card hover effects. Page text, URLs and SEO
  tags are unchanged. The Light/Lux and Flow pages' in-page buttons were
  replaced by the shared call-to-action band, Force's duplicate CTA band was
  merged into one, and the Glassware page now shows its three service cards
  (the text was in the 2.0 code but never displayed).
- 404 and legal pages recolored. `theme-color` is now #2d3b86.

**Motion** (Framer Motion, no AOS)
- Scroll reveals (rise, zoom, slide, blur) with staggered cards.
- Stat counters count up when they come into view.
- Process steps: a line fills as you scroll and each step pops in.
- Hover: cards lift with a pointer-following light, icons fill and turn,
  logos go from gray to color, buttons have a light sweep.
- Hero: words rise in, photo has gentle parallax, the dial's needle settles.
- Hero entrances are CSS, so prerendered text shows straight away.
- Visitors with "reduce motion" on get no movement: `MotionConfig
  reducedMotion="user"`, a global CSS rule, and counters show the final number.

## Checks

- `VITE_PUBLIC_ONLY=true npm run build` and `npm run build` both pass;
  all 15 public pages prerender with their titles and canonical links.
- `tsc`: 4 errors (was 25 before Phase 3). ESLint: 17 problems (was 25).
- Not checked in a real browser from here (no browser in the build
  environment). Please look at the Vercel preview on a phone and a desktop.

## What DLEC needs to give (placeholders)

All in `siteConfig.ts` unless noted. Each one is marked `TODO(DLEC)`.

| Item | Where | Until then |
|---|---|---|
| Real lab or technician photo for the homepage | `HOME_HERO_IMAGE` | 2.0's stock photo is used |
| Real photos for service pages | `image` prop of `PageHero` on each page | 2.0's i.postimg.cc images are used |
| Years in business (founding year) | `STATS.years` | shows "20+", taken from 2.0's "over two decades" |
| Instruments calibrated per year | `STATS.instruments` | hidden |
| Testimonials, with client permission | `TESTIMONIALS` + `FLAGS.showTestimonials` | section hidden |
| Certificate scans (ISO 9001:2015, later 17025) | `CERTIFICATE_IMAGES`, files in `public/images/certificates/` | badges only |
| Public "Verify a certificate" page | `VERIFY_CERTIFICATE_URL` + `FLAGS.showCertificateVerify` | link hidden |
| FAQ answers review | `FAQS` in `homeContent.tsx` | 7 answers from confirmed facts |
| Industry descriptions review | `INDUSTRIES` in `homeContent.tsx` | short texts based on the client list |
| SVG logo / brand files | `public/images/` | colors read from the PNG logo |
| LinkedIn page | `CONTACT.linkedinUrl` | not shown |

Still open from earlier phases: `FLAGS.emergency247` (24/7 stays hidden),
analytics provider, OG image.
