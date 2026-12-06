/**
 * What the family told the setup sheet: which trip and who travels. Stored versioned; anything that does not
 * parse exactly (old version, bad shape, out-of-range numbers) counts as no prefs, so the sheet shows again.
 * The start date is kept by the existing date shift (lib/tripStart), not here.
 */
export type TripPrefs = { v: 1; slug: string; adults: number; childAges: number[] };

const KEY = "rb-prefs";
export const MAX_ADULTS = 8;
export const MAX_CHILDREN = 6;
export const MAX_CHILD_AGE = 17;

const isInt = (value: unknown, min: number, max: number): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;

export function parsePrefs(raw: unknown, slugs: readonly string[]): TripPrefs | null {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return null;
  const value = raw as Record<string, unknown>;
  if (Object.keys(value).sort().join(",") !== "adults,childAges,slug,v") return null;
  if (value.v !== 1) return null;
  if (typeof value.slug !== "string" || !slugs.includes(value.slug)) return null;
  if (!isInt(value.adults, 1, MAX_ADULTS)) return null;
  const ages = value.childAges;
  if (!Array.isArray(ages) || ages.length > MAX_CHILDREN) return null;
  if (!ages.every((age) => isInt(age, 0, MAX_CHILD_AGE))) return null;
  return { v: 1, slug: value.slug, adults: value.adults, childAges: [...(ages as number[])] };
}

export function readPrefs(slugs: readonly string[]): TripPrefs | null {
  try {
    const stored = localStorage.getItem(KEY);
    return stored ? parsePrefs(JSON.parse(stored), slugs) : null;
  } catch {
    return null;
  }
}

export function writePrefs(prefs: TripPrefs): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  } catch {
    // storage blocked: the prefs hold for this visit only
  }
}
