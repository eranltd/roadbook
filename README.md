# Roadbook

**Live app:** https://eranltd.github.io/roadbook/ (password protected; add it to your iPhone home screen from Safari)

החבר לדרך שמכיר את המקום. אפליקציית טיול משפחתית בעברית, מימין לשמאל, שעובדת גם בלי רשת.

Beachhead: Israeli families on self-drive trips in Europe. AI organizes family recommendations into a plan. It does not invent places.

The live sample is a fictional trip, 14–28 August 2027: fly into Verona, Lake Garda (Riva del Garda), then the Dolomites, with girls aged 5 and 2. Marked as sample data throughout.

## Design system

A calm white, invitation-card look built with the [Impeccable](https://github.com/pbakaus/impeccable) design
guide: near-white paper, hairlines, one sage accent, Assistant for headings and body text (hierarchy by weight and size) and one
handwritten Gveret Levin line per screen (all OFL, subset by `npm run fonts`), with an evening (dark) theme. `DESIGN.md` documents it; `PRODUCT.md` holds the product context it was designed from.

Photos come from Wikimedia Commons under free licences and are credited in the app (More → Credits).
`npm run photos` downloads them again, checks each licence and writes AVIF and WebP files to `public/photos`
(needs ffmpeg with libaom-av1 and libwebp). Icons are Lucide (ISC).

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run test
npm run e2e
```

`e2e` builds the app, previews it, and drives an iPhone 17 Pro profile in Playwright: 402×874, deviceScaleFactor 3, touch, iOS 26 Safari user agent. Screenshots land in `e2e/screenshots`.

Vite is pinned to 8.4.1.
