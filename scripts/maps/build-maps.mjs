// Builds the app's line maps from OpenStreetMap data (© OpenStreetMap contributors, ODbL 1.0).
//
//   node scripts/maps/build-maps.mjs            (npm run maps)
//
// For each frame in src/data/maps/frames.json it asks Overpass for water (lake shores and rivers), roads and, in
// the mountains, the high peaks; clips them to the frame, projects them with the same equirectangular projection
// the app uses for pins (src/data/maps/project.ts), simplifies them (Douglas–Peucker, under a pixel) and writes two
// one-colour SVGs: <frame>-land.svg (roads, peaks) and <frame>-water.svg. The app colours them with CSS masks, so
// one file works in the light and the evening theme. Raw Overpass answers are cached in scripts/maps/.cache.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { gzipSync } from "node:zlib";

const ROOT = new URL("../../", import.meta.url);
const FRAMES = JSON.parse(await readFile(new URL("src/data/maps/frames.json", ROOT), "utf8"));
const OUT = new URL("src/assets/maps/", ROOT);
const CACHE = new URL("scripts/maps/.cache/", ROOT);
const MIRRORS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];
const UA = "roadbook-maps/1.0 (https://github.com/eranltd/roadbook)";

/** What each frame draws: the roads by OSM highway class, and whether to add peaks. */
const LAYERS = {
  region: {
    roads: "motorway|trunk",
    water: '["natural"="water"]["water"="lake"]',
    river: "river",
    rivers: [
      "Adige - Etsch",
      "Adige",
      "Sarca",
      "Isarco - Eisack",
      "Eisack - Isarco",
      "Mincio",
      "Rienza - Rienz",
      "Rienza",
    ],
    lakes: ["Lago di Garda"],
    tolerance: 1,
    peaks: false,
  },
  verona: {
    roads: "primary|secondary|tertiary|residential|pedestrian|unclassified",
    water: null,
    river: "river",
    peaks: false,
  },
  garda: {
    roads: "trunk|primary|secondary|tertiary|residential",
    water: '["natural"="water"]',
    river: "river|stream",
    lakes: ["Lago di Garda"],
    peaks: false,
  },
  dolomites: { roads: "trunk|primary|secondary|tertiary", water: '["natural"="water"]', river: "river", peaks: true },
  kronplatz: {
    roads: "trunk|primary|secondary|tertiary",
    water: '["natural"="water"]',
    river: "river",
    rivers: ["Rienza - Rienz", "Rienza", "Rienz"],
    peaks: true,
  },
  austria: {
    roads: "motorway",
    // only the motorways the trip drives: a whole-country motorway query times out on public Overpass
    roadTags: '["ref"~"^(A 1|A 10|A 9|A 4|M1|M7|M0)$"]',
    water: '["natural"="water"]["water"="lake"]',
    river: "river",
    rivers: ["Donau", "Duna", "Enns", "Salzach", "Traun"],
    lakes: ["Balaton", "Hallstätter See", "Traunsee", "Attersee", "Neusiedler See", "Fertő tó"],
    tolerance: 1.5,
    minorWidth: 1.2,
    peaks: false,
  },
  balaton: {
    roads: "trunk|primary|secondary|tertiary",
    water: '["natural"="water"]',
    river: "river",
    lakes: ["Balaton"],
    peaks: false,
  },
  salzkammergut: {
    roads: "trunk|primary|secondary|tertiary|unclassified",
    water: '["natural"="water"]',
    river: "river",
    lakes: ["Hallstätter See", "Grundlsee", "Altausseer See"],
    peaks: true,
  },
  budapest: {
    roads: "trunk|primary|secondary|tertiary",
    water: null,
    river: "river",
    riverWidth: 6,
    peaks: false,
  },
};

async function overpass(name, query) {
  const file = new URL(`${name}.json`, CACHE);
  if (existsSync(file)) return JSON.parse(await readFile(file, "utf8"));
  for (let attempt = 0; attempt < 8; attempt++) {
    const url = MIRRORS[attempt % MIRRORS.length];
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ data: query }),
      });
      if (res.ok) {
        const json = await res.json();
        await mkdir(CACHE, { recursive: true });
        await writeFile(file, JSON.stringify(json));
        return json;
      }
      console.warn(`${name}: ${url} answered ${res.status}`);
    } catch (error) {
      console.warn(`${name}: ${url} failed (${error.message})`);
    }
    await new Promise((resolve) => setTimeout(resolve, 2000 * 2 ** Math.min(attempt, 4)));
  }
  throw new Error(`${name}: Overpass did not answer`);
}

function projector({ bbox: [w, s, e, n], width }) {
  const k = Math.cos((((s + n) / 2) * Math.PI) / 180);
  const scale = width / ((e - w) * k);
  const height = Math.round((n - s) * scale * 10) / 10;
  return { height, xy: ([lng, lat]) => [(lng - w) * k * scale, (n - lat) * scale] };
}

/** Keeps the runs of a line that fall inside the frame (plus one point either side so it reaches the edge). */
function clip(points, [w, s, e, n]) {
  const inside = ([lng, lat]) => lng >= w && lng <= e && lat >= s && lat <= n;
  const runs = [];
  let run = [];
  points.forEach((p, i) => {
    const keep = inside(p) || (points[i - 1] && inside(points[i - 1])) || (points[i + 1] && inside(points[i + 1]));
    if (keep) run.push(p);
    else if (run.length) {
      runs.push(run);
      run = [];
    }
  });
  if (run.length) runs.push(run);
  return runs.filter((r) => r.length > 1);
}

function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const [ax, ay] = points[0];
  const [bx, by] = points[points.length - 1];
  const len = Math.hypot(bx - ax, by - ay) || 1;
  let max = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i];
    const d = Math.abs((by - ay) * px - (bx - ax) * py + bx * ay - by * ax) / len;
    if (d > max) {
      max = d;
      index = i;
    }
  }
  if (max <= tolerance) return [points[0], points[points.length - 1]];
  return [...simplify(points.slice(0, index + 1), tolerance).slice(0, -1), ...simplify(points.slice(index), tolerance)];
}

const r1 = (v) => Math.round(v * 10) / 10;
/** Chains lines that share an endpoint, so a road split into many OSM ways becomes one path. */
function merge(lines) {
  const key = ([x, y]) => `${x},${y}`;
  const ends = new Map();
  const add = (k, i) => ends.set(k, [...(ends.get(k) ?? []), i]);
  lines.forEach((line, i) => {
    add(key(line[0]), i);
    add(key(line.at(-1)), i);
  });
  const used = new Set();
  const take = (k) => {
    const i = (ends.get(k) ?? []).find((j) => !used.has(j));
    if (i === undefined) return undefined;
    used.add(i);
    return lines[i];
  };
  const out = [];
  lines.forEach((start, i) => {
    if (used.has(i)) return;
    used.add(i);
    let line = start;
    for (let next = take(key(line.at(-1))); next; next = take(key(line.at(-1)))) {
      line = line.concat((key(next[0]) === key(line.at(-1)) ? next : [...next].reverse()).slice(1));
    }
    for (let prev = take(key(line[0])); prev; prev = take(key(line[0]))) {
      line = (key(prev.at(-1)) === key(line[0]) ? prev : [...prev].reverse()).slice(0, -1).concat(line);
    }
    out.push(line);
  });
  return out;
}

function pathOf(lines, xy, tolerance) {
  return merge(lines)
    .map((line) => simplify(line.map(xy), tolerance))
    .filter(
      (line) =>
        line.length > 1 && Math.hypot(line[0][0] - line.at(-1)[0], line[0][1] - line.at(-1)[1]) + line.length > 2,
    )
    .map((line) => "M" + line.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L"))
    .join("");
}

function linesOf(elements, bbox) {
  const lines = [];
  for (const el of elements) {
    const geometries = el.type === "way" ? [el.geometry] : (el.members ?? []).map((m) => m.geometry);
    for (const g of geometries)
      if (g)
        lines.push(
          ...clip(
            g.map((p) => [p.lon, p.lat]),
            bbox,
          ),
        );
  }
  return lines;
}

/** Joins a multipolygon's outer ways end to end into closed rings, for a filled lake. */
function rings(relation) {
  const ways = relation.members
    .filter((m) => m.role === "outer" && m.geometry)
    .map((m) => m.geometry.map((p) => [p.lon, p.lat]));
  const same = (a, b) => a[0] === b[0] && a[1] === b[1];
  const out = [];
  while (ways.length) {
    let ring = ways.shift();
    let grew = true;
    while (!same(ring[0], ring.at(-1)) && grew) {
      grew = false;
      for (let i = 0; i < ways.length; i++) {
        const way = ways[i];
        if (same(ring.at(-1), way[0])) ring = ring.concat(way.slice(1));
        else if (same(ring.at(-1), way.at(-1))) ring = ring.concat(way.slice(0, -1).reverse());
        else continue;
        ways.splice(i, 1);
        grew = true;
        break;
      }
    }
    out.push(ring);
  }
  return out;
}

function svg(width, height, groups) {
  const body = groups
    .filter((g) => g.d)
    .map((g) =>
      g.fill
        ? `<path d="${g.d}" fill="#000" fill-opacity="${g.fill}" stroke="none"/>`
        : `<path d="${g.d}" fill="none" stroke="#000" stroke-width="${g.width}" stroke-linecap="round" stroke-linejoin="round"/>`,
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.round(width)} ${height}">${body}</svg>\n`;
}

await mkdir(OUT, { recursive: true });
const report = [];
// `npm run maps -- region kronplatz` redraws only the named frames; no names redraws all of them.
const ONLY = process.argv.slice(2);
for (const [name, frame] of Object.entries(FRAMES)) {
  if (ONLY.length > 0 && !ONLY.includes(name)) continue;
  const layer = LAYERS[name];
  const [w, s, e, n] = frame.bbox;
  const area = `(${s},${w},${n},${e})`;
  const { height, xy } = projector(frame);
  const tolerance = layer.tolerance ?? 0.6;

  const roads = await overpass(
    `${name}-roads`,
    `[out:json][timeout:90];way["highway"~"^(${layer.roads})$"]${layer.roadTags ?? ""}${area};out geom qt;`,
  );
  const major = new Set(["motorway", "trunk", "primary"]);
  const roadLines = (want) =>
    linesOf(
      roads.elements.filter((el) => want(major.has(el.tags?.highway))),
      frame.bbox,
    );

  const water = await overpass(
    `${name}-water`,
    `[out:json][timeout:90];(${layer.water ? `way${layer.water}${area};relation${layer.water}${area};` : ""}way["waterway"~"^(${layer.river})$"]${area};);out geom qt;`,
  );
  const shores = linesOf(
    water.elements.filter((el) => !el.tags?.waterway),
    frame.bbox,
  );
  const rivers = linesOf(
    water.elements.filter((el) => el.tags?.waterway && (!layer.rivers || layer.rivers.includes(el.tags.name))),
    frame.bbox,
  );
  const lakeFill = water.elements
    .filter((el) => el.type === "relation" && layer.lakes?.includes(el.tags?.name))
    .flatMap(rings)
    .map((ring) => {
      // Clamp to the frame so a big lake costs only the part we can see.
      const clamped = ring
        .slice(0, -1)
        .map(xy)
        .map(([x, y]) => [Math.min(Math.max(x, 0), frame.width), Math.min(Math.max(y, 0), height)])
        .filter((p, i, all) => i === 0 || p[0] !== all[i - 1][0] || p[1] !== all[i - 1][1]);
      // Split at the point farthest from the start so neither half is degenerate.
      const [x0, y0] = clamped[0];
      let far = 1;
      clamped.forEach(([x, y], i) => {
        if (Math.hypot(x - x0, y - y0) > Math.hypot(clamped[far][0] - x0, clamped[far][1] - y0)) far = i;
      });
      const kept = [
        ...simplify(clamped.slice(0, far + 1), tolerance).slice(0, -1),
        ...simplify([...clamped.slice(far), clamped[0]], tolerance).slice(0, -1),
      ];
      return kept.length > 2 ? "M" + kept.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L") + "Z" : "";
    })
    .join("");

  let peaks = "";
  if (layer.peaks) {
    const data = await overpass(`${name}-peaks`, `[out:json][timeout:60];node["natural"="peak"]["ele"]${area};out qt;`);
    peaks = data.elements
      .filter((p) => Number.parseFloat(p.tags.ele) >= 2900)
      .map((p) => {
        const [x, y] = xy([p.lon, p.lat]);
        return `M${r1(x - 3)} ${r1(y + 2.5)}L${r1(x)} ${r1(y - 2.5)}L${r1(x + 3)} ${r1(y + 2.5)}`;
      })
      .join("");
  }

  const land = svg(frame.width, height, [
    {
      d: pathOf(
        roadLines((isMajor) => !isMajor),
        xy,
        tolerance,
      ),
      width: layer.minorWidth ?? (name === "verona" ? 0.9 : 0.7),
    },
    {
      d: pathOf(
        roadLines((isMajor) => isMajor),
        xy,
        tolerance,
      ),
      width: 1.6,
    },
    { d: peaks, width: 0.9 },
  ]);
  const wet = svg(frame.width, height, [
    { d: lakeFill, fill: 0.4 },
    { d: pathOf(shores, xy, tolerance), width: 1.4 },
    { d: pathOf(rivers, xy, tolerance), width: layer.riverWidth ?? (name === "verona" ? 5 : 1.2) },
  ]);
  for (const [suffix, content] of [
    ["land", land],
    ["water", wet],
  ]) {
    await writeFile(new URL(`${name}-${suffix}.svg`, OUT), content);
    report.push(
      `${name}-${suffix}.svg  ${(content.length / 1024).toFixed(1)} KB  (${(gzipSync(content).length / 1024).toFixed(1)} KB gz)`,
    );
  }
}
console.log(report.join("\n"));
