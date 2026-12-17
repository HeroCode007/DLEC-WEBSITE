# Image sources

Original images live here. `npm run images` turns them into the small files the
site actually serves (in `public/`) and records their sizes in `imageSizes.ts`.
Commit both the originals and the output.

- `dlec-logo.png` -> `public/images/dlec-logo.png` (192 px high; a WebP came out larger, so PNG only)
- `eminent-customers-sheet.jpg` -> `public/images/eminent-customers-sheet.avif` + `.webp`
- `clients/*.jpg` -> `public/clients/*.webp` (client logo wall)
- `photos/*.jpg|png` -> `public/images/<name>.avif` + `.webp`, max 1280 px wide
  (page hero photos; name each file after its page, e.g. `pressure.jpg`)

The page hero photos are still loaded from i.postimg.cc because that host
couldn't be reached from the build machine. To self-host them, save the
originals into `photos/` with these names and run `npm run images`:
home-hero, temperature, pressure, weighing, sound, light-lux, flow,
electrical, force, glassware, line-length.

After that, point each page's hero `<img>` at `/images/<name>.webp` (or a
`<picture>` with the AVIF first) and use `sizeOf()` from `imageAttrs.ts` for
width and height. Then `https://i.postimg.cc` can come out of the
Content-Security-Policy in `vercel.json` and the preconnect in `index.html`.
