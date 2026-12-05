import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../public/icons");

function svg(size, inset) {
  const radius = Math.round(size * 0.18);
  const stroke = Math.max(8, Math.round(size * 0.045));
  const pinStroke = Math.max(8, Math.round(size * 0.04));
  const scale = size / 78;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#07080a"/>
  <rect x="${inset}" y="${inset}" width="${size - inset * 2}" height="${size - inset * 2}" rx="${radius}" fill="none" stroke="#ff8a1f" stroke-width="${stroke}"/>
  <g transform="translate(${size / 2} ${size * 0.52}) scale(${scale}) translate(-12 -12)" fill="none" stroke="#ff8a1f" stroke-width="${(pinStroke / scale).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round">
    <path d="M12 21.2s6.2-5.6 6.2-10.2a6.2 6.2 0 1 0-12.4 0c0 4.6 6.2 10.2 6.2 10.2Z"/>
    <circle cx="12" cy="11" r="1.7" fill="#ff8a1f" stroke="none"/>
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
  await page.setContent(`<style>html,body{margin:0;background:#07080a}</style>${markup}`);
  await page.screenshot({ path: resolve(root, name), omitBackground: false });
}
await browser.close();
console.log("wrote", files.map((f) => f[0]).join(", "));
