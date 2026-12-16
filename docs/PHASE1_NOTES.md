# DLEC Website 3.0 — Phase 1 notes

Branch `3.0` was started from GitHub `main` at commit `6ec3421`.
Any uncommitted changes on the local PC are **not** in this branch.

## 1. Things to fill in or confirm (Phase 0)

All of these live in **`siteConfig.ts`**. Change them there once and the
header, footer, Contact page, quote form, 404 page, service pages,
certificate page and the JSON-LD in `index.html` all update together.

| Item | Current value | Why it's marked |
|---|---|---|
| Phone / WhatsApp | `0321-4182021` (`+923214182021`) | Already used everywhere on 2.0, in three formats. Confirm it's the official number. |
| Email | `mail.dlec@gmail.com` | 2.0 showed this in the footer, JSON-LD and certificate page, and `calibrations.dlec@gmail.com` on the Contact page. Pick one. |
| Hours | Mon–Sat 9:00 AM – 5:00 PM PKT, Sunday closed | Same hours 2.0 showed (it said "PST"). Confirm. |
| `FLAGS.emergency247` | `false` | 2.0 claimed "Emergency calibration services available 24/7". Hidden until DLEC confirms; set to `true` to bring it back. |
| `FLAGS.showClientLogos` | `true` | The 34 client logos now show on Home and About. **Set to `false` before going live unless DLEC has permission to show them.** |
| `OG_IMAGE` | `/og-image.png` (logo + name, 1200×630) | Replace with a branded image or real lab photo later. |

## 2. Quote form setup

The form in `QuoteForm.tsx` sends to the URL in the environment variable
**`VITE_QUOTE_FORM_ENDPOINT`**.

1. Create a free form at formspree.io (sign in with the DLEC email you want quotes to go to).
2. Copy the form URL, e.g. `https://formspree.io/f/abcdwxyz`.
3. In Vercel → Project Settings → Environment Variables, add
   `VITE_QUOTE_FORM_ENDPOINT` = that URL (Production and Preview), then redeploy.
   For local testing, put it in `.env.local`.

Until it is set, the form still works: pressing **Request Quote** opens
WhatsApp with the whole request filled in, and the page shows a
"press send in WhatsApp" message. Spam protection is a hidden honeypot field
(`_gotcha`, which Formspree also understands).

## 3. Certification claims needing DLEC sign-off

No claim was added or removed. Each file below has a
`TODO(DLEC sign-off)` comment. Line numbers are as of this branch.

| Claim | Where |
|---|---|
| ISO 9001:2015 certified | `index.html` title, description, keywords, og:description (lines 10–16); `vite.config.ts` JSON-LD description; `HomePage.tsx` title, meta description, hero paragraph (92, 95, 111); `Footer.tsx` Certifications column (47); `ForceCalibration.tsx` (206); `EminentCustomersSection.tsx` intro (94); `CertificateVerifyPage.tsx` (120, 177, 310); `AdminCertificatesDashboard.tsx` header (361) |
| "ISO Certified" / "ISO certified" | `ContactPage.tsx` Why Choose card (168); `TemperatureCalibration.tsx` meta (55); `WeighingScalesCalibration.tsx` meta (47) and card (215); `LineLengthCalibration.tsx` (129); `LineLengthCalibrationPage.tsx` "ISO Certification" card (108) |
| ISO 17025 | `LineLengthCalibration.tsx` (130): "Calibrations performed to ISO 17025 standards" |
| Accredited | `ConstructionCalibration.tsx` (Glassware) hero (73); `ForceCalibration.tsx` "Accredited Precision" (205) |
| ASTM | `Footer.tsx` "ASTM Member" (48); `ForceCalibration.tsx` (307) |
| NIST | `index.html` og:description (16); `WeighingScalesCalibration.tsx` "NIST Class F weights" (136); `SoundLevelCalibration.tsx` (156, 183) |
| ISO compliance / ISO-compliant / ISO standards / ISO Quality System / ISO Verified | `TemperatureCalibration.tsx` (24, 138); `ElectricalTestCalibration.tsx` meta (55); `FlowEquipmentCalibration.tsx` (233); `LineLengthCalibrationPage.tsx` (35, 102); `SoundLevelCalibration.tsx` (23); `EminentCustomersSection.tsx` badge on every client card (237) |
| "35+ industry leaders" (stat) | `EminentCustomersSection.tsx` (94); the list has 34 clients |

Already hidden on 2.0 (inside commented-out sections, not shown on the
site): `WeighingScalesCalibration.tsx` 136 and 172, `SoundLevelCalibration.tsx` 156 and 183.

## 4. Known limits

- Vercel rewrites every URL to `index.html`, so the new 404 page shows the
  right content but the server still answers with status 200 ("soft 404").
  Prerendering in Phase 2 fixes this.
- The two mismatched URLs (`line-length-calibration` = Pressure,
  `construction-calibration` = Glassware) are unchanged; renaming them with
  301 redirects is Phase 2.
