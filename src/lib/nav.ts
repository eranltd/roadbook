/** Phone tabs. Hash routing, same idea as stocks-brain, so a refresh keeps the screen offline. */

export const TABS = ["route", "day", "places", "more"] as const;

export const AREA_IDS = ["verona", "riva", "dolomites"] as const;

export type AreaId = (typeof AREA_IDS)[number];

export type TabId = (typeof TABS)[number];

export const TAB_LABEL: Record<TabId, string> = {
  route: "מסלול",
  day: "יום",
  places: "מקומות",
  more: "עוד",
};

export function parseHash(hash: string): { tab: TabId; day: number; area: AreaId } {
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
  const day = tab === "day" && Number.isInteger(n) && n >= 0 ? n : 0;
  const area = (AREA_IDS as readonly string[]).includes(parts[1] ?? "") ? (parts[1] as AreaId) : "verona";
  return { tab, day, area };
}

export function tabFromHash(hash: string): TabId {
  return parseHash(hash).tab;
}

export function hashFor(tab: TabId, day = 0, area: AreaId = "verona"): string {
  if (tab === "day" && day > 0) return `#day/${day}`;
  if (tab === "places" && area !== "verona") return `#places/${area}`;
  return `#${tab}`;
}
