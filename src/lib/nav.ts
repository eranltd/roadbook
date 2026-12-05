/** Phone tabs. Hash routing, same idea as stocks-brain, so a refresh keeps the screen offline. */

export const TABS = ["route", "day", "places", "more"] as const;

export type TabId = (typeof TABS)[number];

export const TAB_LABEL: Record<TabId, string> = {
  route: "מסלול",
  day: "יום",
  places: "מקומות",
  more: "עוד",
};

export function parseHash(hash: string): { tab: TabId; day: number } {
  let raw = String(hash ?? "").replace(/^#/, "");
  try {
    raw = decodeURIComponent(raw);
  } catch {
    /* malformed hash: read it as written */
  }
  const parts = (raw.split("?")[0] ?? "").split("/");
  const head = parts[0] ?? "";
  const tab = (TABS as readonly string[]).includes(head) ? (head as TabId) : "route";
  const n = Number(parts[1]);
  const day = Number.isInteger(n) && n >= 0 ? n : 0;
  return { tab, day };
}

export function tabFromHash(hash: string): TabId {
  return parseHash(hash).tab;
}

export function hashFor(tab: TabId, day = 0): string {
  if (tab === "day" && day > 0) return `#day/${day}`;
  return `#${tab}`;
}
