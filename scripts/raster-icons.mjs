import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../public/icons");

// The mark from src/app/shell/Logo.tsx: a white pin on a road, on Garda teal (the light theme's --brand).
const TEAL = "#00727d";
const WHITE = "#fefdfb";

function svg(size, inset) {
  // `inset` is the safe zone: the maskable icon keeps the mark inside its centre circle.
  const scale = (size - inset * 2) / 24 / 1.25;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${TEAL}"/>
  <g transform="translate(${size / 2} ${size / 2}) scale(${scale.toFixed(3)}) translate(-12 -12)" fill="none" stroke="${WHITE}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
    <path d="M12 15.5s4.5-3.8 4.5-7.3a4.5 4.5 0 1 0-9 0c0 3.5 4.5 7.3 4.5 7.3Z"/>
    <circle cx="12" cy="8.2" r="1.4" fill="${WHITE}" stroke="none"/>
    <path d="M5 20.5c2.5-1.6 4.8-1.6 7 0s4.5 1.6 7 0"/>
  </g>
</svg>`;
}

const files = [
  ["icon-192.png", 192, 22],
  ["icon-512.png", 512, 58],
  ["apple-touch-icon.png", 180, 18],
  ["icon-maskable-512.png", 512, 96],
];

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
await mkdir(root, { recursive: true });
for (const [name, size, inset] of files) {
  const markup = svg(size, inset);
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>html,body{margin:0;background:${TEAL}}</style>${markup}`);
  await page.screenshot({ path: resolve(root, name), omitBackground: false });
}
await browser.close();
console.log("wrote", files.map((f) => f[0]).join(", "));
