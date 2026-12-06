import { useSyncExternalStore } from "react";

/**
 * Hash routing: the hash is the only source of truth, so a reload, a shared
 * link and an offline start all land on the same screen.
 */

export const TABS = ["route", "stays", "day", "places", "more"] as const;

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
  const [path = ""] = decode(hash).split("?");
  const [head = "", param] = path.split("/");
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

const readHash = () => window.location.hash;

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, readHash);
  return parseRoute(hash);
}
