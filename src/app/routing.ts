import { useSyncExternalStore } from "react";

/**
 * Hash routing: the hash is the only source of truth, so a reload, a shared
 * link and an offline start all land on the same screen.
 */

export const TABS = ["route", "stays", "day", "places", "more"] as const;

/**
 * The trip's slug leads the hash (#austria/stays/salzkammergut). Routing knows only the slugs that exist and
 * which one is open, so every link it writes stays inside the open trip.
 */
let knownSlugs: readonly string[] = [];
let openSlug: string | null = null;

export function setTripSlugs(slugs: readonly string[], open: string | null): void {
  knownSlugs = slugs;
  openSlug = open;
}

/** The trip slug at the head of a hash, if it is a known one. */
export function slugOf(hash: string): string | null {
  const head = decode(hash).split("?")[0]?.split("/")[0] ?? "";
  return knownSlugs.includes(head) ? head : null;
}

export type TabId = (typeof TABS)[number];

export type Route =
  | { tab: "route" }
  /** `areaId` comes straight from the URL; the stays screen checks it against its areas. */
  | { tab: "stays"; areaId: string | null }
  | { tab: "day"; day: number }
  /** `baseId` comes straight from the URL; the places screen checks it against the trip. */
  | { tab: "places"; baseId: string | null }
  | { tab: "more" };

function isTab(value: string): value is TabId {
  return (TABS as readonly string[]).includes(value);
}

function decode(hash: string): string {
  const raw = hash.replace(/^#/, "");
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw; // a malformed escape: read the hash as written
  }
}

export function parseRoute(hash: string): Route {
  const [full = ""] = decode(hash).split("?");
  const parts = full.split("/");
  if (knownSlugs.includes(parts[0] ?? "")) parts.shift();
  const [head = "", param] = parts;
  const tab = isTab(head) ? head : "route";
  switch (tab) {
    case "day": {
      const day = Number(param);
      return { tab, day: Number.isInteger(day) && day >= 0 ? day : 0 };
    }
    case "places":
      return { tab, baseId: param || null };
    case "stays":
      return { tab, areaId: param || null };
    default:
      return { tab };
  }
}

export function hrefFor(route: Route): string {
  const path = pathFor(route).slice(1);
  return openSlug ? `#${openSlug}/${path}` : `#${path}`;
}

function pathFor(route: Route): string {
  switch (route.tab) {
    case "day":
      return route.day > 0 ? `#day/${route.day}` : "#day";
    case "places":
      return route.baseId ? `#places/${encodeURIComponent(route.baseId)}` : "#places";
    case "stays":
      return route.areaId ? `#stays/${encodeURIComponent(route.areaId)}` : "#stays";
    default:
      return `#${route.tab}`;
  }
}

export function navigate(route: Route): void {
  window.location.hash = hrefFor(route);
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

// While the setup sheet is open (#setup) the screen behind it stays the one it was opened from,
// rather than falling back to the route tab.
let behindSheet = "";
const readHash = () => {
  const hash = window.location.hash;
  if (hash === "#setup") return behindSheet;
  behindSheet = hash;
  return hash;
};

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, readHash);
  return parseRoute(hash);
}
