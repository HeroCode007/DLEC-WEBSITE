# DLEC Website 3.0 — Phase 1 notes

Branch `3.0` was started from GitHub `main` at commit `6ec3421`.
Any uncommitted changes on the local PC are **not** in this branch.

## 1. Contact details, hours and flags

All of these live in **`siteConfig.ts`**. Change them there once and the
header, footer, Contact page, quote form, 404 page, service pages,
certificate page and the JSON-LD in `index.html` all update together.

Confirmed by DLEC on 17 Dec 2026:

| Item | Value |
|---|---|
| Primary phone / WhatsApp | `0321-4182021` (`+923214182021`) |
| Second phone | `0300-4961239` (`+923004961239`), shown in footer and on the Contact page |
| Email | `mail.dlec@gmail.com` (the old `calibrations.dlec@gmail.com` is no longer shown) |
| Hours | Mon–Sat 9:00 AM – 5:00 PM PKT, Sunday closed. Also in the JSON-LD as `openingHoursSpecification`. |
| `FLAGS.showClientLogos` | `true`: DLEC has permission to show the client logos. |

Still open:

| Item | Current value | Why it's marked |
|---|---|---|
| `FLAGS.emergency247` | `false` | 2.0 claimed "Emergency calibration services available 24/7". Hidden until DLEC confirms; set to `true` to bring it back. |
| `OG_IMAGE` | `/og-image.png` (logo + name, 1200×630) | Replace with a branded image or real lab photo later. |

## 2. Quote form setup

The form in `QuoteForm.tsx` posts to DLEC's Formspree form,
**`https://formspree.io/f/xjkopwjn`**, set as `QUOTE_FORM_ENDPOINT` in
`siteConfig.ts`. No Vercel setting is needed. The form ID is public by design.

- The Formspree form must be owned by, and deliver to, **mail.dlec@gmail.com**.
  Check this in the Formspree dashboard. (Formspree may ask to confirm the
  form on its first real submission.)
- To use a different form without a code change, set `VITE_QUOTE_FORM_ENDPOINT`
  in Vercel or `.env.local`; it overrides the default.
- If the request fails, the page shows an error with WhatsApp, call and email
  buttons. Spam protection is a hidden honeypot field (`_gotcha`, which
  Formspree understands).
- No test entries were sent to the form from this branch.

## 3. Certification claims

DLEC confirmed (17 Dec 2026): **ISO 9001:2015 held**, **ISO/IEC 17025 in
progress**, traceability "PCSIR, ASTM, NPL". The site must not call DLEC
"accredited" until ISO/IEC 17025 is granted.

Changed on this branch:

| Where | Before | Now |
|---|---|---|
| `ConstructionCalibration.tsx` (Glassware) hero | "Accredited calibration, maintenance…" | "Traceable calibration, maintenance…" |
| `ForceCalibration.tsx` feature card | "Accredited Precision" | "Certified Quality System" |
| `LineLengthCalibration.tsx` (Pressure) | "ISO Certified Calibration" / "Calibrations performed to ISO 17025 standards" | "ISO 9001:2015 Certified Calibration" / "…under our ISO 9001:2015 quality system, traceable to PCSIR and NPL. ISO/IEC 17025 is in progress." |
| `Footer.tsx` Certifications column | "ISO 9001:2015 Certified", "ASTM Member" | "ISO 9001:2015 Certified", "ISO/IEC 17025 (in progress)", "Traceable to PCSIR and NPL" |
| `ContactPage.tsx` Why Choose card | "ISO Certified" | "ISO 9001:2015 Certified", traceable to PCSIR and NPL, 17025 in progress |

No page, meta tag or JSON-LD now says "accredited" or "ISO 17025" as held.

**To confirm with DLEC: ASTM.** DLEC wrote "Traceable to PCSIR ASTM NPL".
PCSIR and NPL are measurement institutes; ASTM publishes test standards and
does not calibrate, so the site says "traceable to PCSIR and NPL" and keeps
ASTM only where it describes standards followed (`ForceCalibration.tsx` 307:
"Meet ASTM, ISO, and other international standards"). Change
`CERTIFICATIONS.traceability` in `siteConfig.ts` if DLEC wants other wording.

**NIST mentions left unchanged** (DLEC listed PCSIR and NPL, not NIST):

- `index.html` og:description (line 16): "NIST & national standards traceable". This one is live (link previews).
- `WeighingScalesCalibration.tsx` 136: "NIST Class F weights" (inside a commented-out section, not shown).
- `SoundLevelCalibration.tsx` 156 and 183 (inside a commented-out section, not shown).

**Other open items:**

- "35+ industry leaders" (`EminentCustomersSection.tsx` 94): the list has 34 clients.
- "ISO Verified" badge on every client card (`EminentCustomersSection.tsx`).
- General "ISO compliance / ISO standards" wording on the Temperature,
  Electrical, Flow, Line Length and Sound Level pages is unchanged.

## 4. Known limits

- Vercel rewrites every URL to `index.html`, so the new 404 page shows the
  right content but the server still answers with status 200 ("soft 404").
  Prerendering in Phase 2 fixes this.
- The two mismatched URLs (`line-length-calibration` = Pressure,
  `construction-calibration` = Glassware) are unchanged; renaming them with
  301 redirects is Phase 2.
