# Roadbook

החבר לדרך שמכיר את המקום. אפליקציית טיול משפחתית בעברית, מימין לשמאל, שעובדת גם בלי רשת.

Beachhead: Israeli families on self-drive trips in Europe. AI organizes family recommendations into a plan. It does not invent places.

The live sample is a fictional trip, 14–28 August 2027: fly into Verona, Lake Garda (Riva del Garda), then the Dolomites, with girls aged 5 and 2. Marked as sample data throughout.

## Design system

Ported from [stocks-brain](https://github.com/eranltd/stocks-brain) `site/src/index.css`, `site/src/components/ui.jsx`, and `site/src/components/shell.jsx`. There is no standalone package there. Dark is the default; light is opt-in. Hebrew uses Heebo for glyphs the Latin faces (Inter, Barlow Condensed, JetBrains Mono) do not cover, with tighter tracking so the same weights stay readable.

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
