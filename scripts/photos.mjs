// Downloads the trip photos from Wikimedia Commons, checks each file's licence, and writes sized AVIF and WebP
// files to public/photos. The source list and the credits the app shows live in src/data/sample/photos.json;
// this script fills in the author and licence from Commons, so the credits always match the file page.
//
//   npm run photos           (needs ffmpeg with libaom-av1 and libwebp)
//
// Only licences that allow reuse with attribution are accepted. Photos are cropped and resized, which the
// credits say.
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const listPath = join(root, "src/data/sample/photos.json");
const outDir = join(root, "public/photos");
const UA = { "User-Agent": "Roadbook/0.1 (https://github.com/eranltd/roadbook; photo credits build)" };
const ALLOWED = /^(CC0|Public domain|CC BY(-SA)? \d\.\d)/;

/** Output sizes per kind, in device pixels. Heroes fill a phone's width at about 2.5x. */
const SIZES = { hero: { w: 1080, h: 608 }, thumb: { w: 240, h: 240 } };

const strip = (html = "") =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

async function commons(title, width) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    titles: title,
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
    iiurlwidth: String(width),
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers: UA });
  const page = Object.values((await res.json()).query.pages)[0];
  const info = page.imageinfo?.[0];
  if (!info) throw new Error(`${title}: not found on Commons`);
  const meta = info.extmetadata;
  const value = (key) => strip(meta[key]?.value);
  return {
    thumb: info.thumburl,
    page: info.descriptionurl,
    artist: value("Artist")
      .replace(/^This Photo was taken by /, "")
      .replace(/\.$/, ""),
    license: value("LicenseShortName"),
    licenseUrl: meta.LicenseUrl ? value("LicenseUrl") : null,
  };
}

function crop(src, kind, [fx, fy]) {
  const { w, h } = SIZES[kind];
  // Scale to cover the target box, then crop around the focus point.
  return [
    `scale='if(gt(a,${w}/${h}),-2,${w})':'if(gt(a,${w}/${h}),${h},-2)':flags=lanczos`,
    `crop=${w}:${h}:'max(0,min(iw-${w},iw*${fx}-${w}/2))':'max(0,min(ih-${h},ih*${fy}-${h}/2))'`,
  ].join(",");
}

const list = JSON.parse(await readFile(listPath, "utf8"));
await mkdir(outDir, { recursive: true });
const tmp = await mkdtemp(join(tmpdir(), "rb-photos-"));
try {
  for (const [slot, entry] of Object.entries(list)) {
    const info = await commons(entry.file, entry.kind === "hero" ? 2000 : 900);
    if (!ALLOWED.test(info.license)) throw new Error(`${slot}: licence "${info.license}" is not allowed`);
    const jpg = join(tmp, "src.jpg");
    await writeFile(jpg, Buffer.from(await (await fetch(info.thumb, { headers: UA })).arrayBuffer()));
    const name = slot.replace(":", "-");
    const vf = crop(jpg, entry.kind, entry.focus);
    const ff = (...args) => execFileSync("ffmpeg", ["-v", "error", "-y", "-i", jpg, "-vf", vf, ...args]);
    ff(
      "-c:v",
      "libaom-av1",
      "-still-picture",
      "1",
      "-crf",
      entry.kind === "hero" ? "34" : "30",
      "-cpu-used",
      "4",
      "-pix_fmt",
      "yuv420p",
      join(outDir, `${name}.avif`),
    );
    ff("-c:v", "libwebp", "-quality", entry.kind === "hero" ? "72" : "78", join(outDir, `${name}.webp`));
    Object.assign(entry, {
      page: info.page,
      artist: info.artist,
      license: info.license,
      licenseUrl: info.licenseUrl,
    });
    console.log(`${slot}: ${info.license}, ${info.artist}`);
  }
  await writeFile(listPath, `${JSON.stringify(list, null, 2)}\n`);
} finally {
  await rm(tmp, { recursive: true, force: true });
}
