/** Phone tabs. Hash routing, same idea as stocks-brain, so a refresh keeps the screen offline. */

export const TABS = ["route", "day", "places", "more"] as const;

export type TabId = (typeof TABS)[number];

export const TAB_LABEL: Record<TabId, string> = {
  route: "מסלול",
  day: "יום",
  places: "מקומות",
  more: "עוד",
};

export function tabFromHash(hash: string): TabId {
  let raw = String(hash ?? "").replace(/^#/, "");
  try {
    raw = decodeURIComponent(raw);
  } catch {
    /* malformed hash: read it as written */
  }
  const path = raw.split("?")[0] ?? "";
  return (TABS as readonly string[]).includes(path) ? (path as TabId) : "route";
}

export function hashFor(tab: TabId): string {
  return `#${tab}`;
}
