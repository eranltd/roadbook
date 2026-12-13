import type { ChildFit, FamilySource, FitLevel, LatLng, LookupSource, Place, UnverifiedNote, Weekday } from "./types";

const EARTH_RADIUS_KM = 6371;

/** Great-circle distance. */
export function distanceKm(a: LatLng, b: LatLng): number {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return EARTH_RADIUS_KM * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

export type SourcesByKind = { family: FamilySource[]; lookup: LookupSource[]; unverified: UnverifiedNote[] };

export function sourcesByKind(place: Place): SourcesByKind {
  const grouped: SourcesByKind = { family: [], lookup: [], unverified: [] };
  for (const source of place.sources) {
    switch (source.kind) {
      case "family":
        grouped.family.push(source);
        break;
      case "lookup":
        grouped.lookup.push(source);
        break;
      case "unverified":
        grouped.unverified.push(source);
        break;
    }
  }
  return grouped;
}

export function fitFor(place: Place, childId: string): ChildFit | undefined {
  return place.fit.find((fit) => fit.childId === childId);
}

const FIT_SCORE: Record<FitLevel, number> = { fits: 2, caveat: 1, noFit: 0 };

/** Sum over the children. A child with no fit note counts as not fitting. */
export function fitScore(place: Place, childIds: readonly string[]): number {
  return childIds.reduce((sum, id) => sum + FIT_SCORE[fitFor(place, id)?.level ?? "noFit"], 0);
}

/** Named family sources first, then fit across the children, then distance from the base. */
export function rankPlaces(places: readonly Place[], origin: LatLng, childIds: readonly string[]): Place[] {
  const keyed = places.map((place) => ({
    place,
    families: sourcesByKind(place).family.length,
    fit: fitScore(place, childIds),
    km: distanceKm(origin, place.location),
  }));
  keyed.sort((a, b) => b.families - a.families || b.fit - a.fit || a.km - b.km);
  return keyed.map((entry) => entry.place);
}

export type PlaceSort = "recommended" | "closest" | "kids";

/**
 * Recommended is `rankPlaces` and kids is fit across the children, both breaking ties by distance from `origin`
 * (the base, so the order never depends on where the phone is). Closest is distance from `user`, the device's
 * real position; with no position yet it falls back to the recommended order rather than guess a nearest.
 */
export function sortPlaces(
  places: readonly Place[],
  sort: PlaceSort,
  origin: LatLng,
  childIds: readonly string[],
  user: LatLng | null,
): Place[] {
  if (sort === "recommended" || (sort === "closest" && !user)) return rankPlaces(places, origin, childIds);
  const keyed = places.map((place) => ({
    place,
    fit: fitScore(place, childIds),
    km: distanceKm(sort === "closest" && user ? user : origin, place.location),
  }));
  keyed.sort((a, b) => (sort === "kids" ? b.fit - a.fit || a.km - b.km : a.km - b.km));
  return keyed.map((entry) => entry.place);
}

/** Beyond this a walking or driving estimate means nothing (someone checking the trip from home). */
export const MAX_ESTIMATE_KM = 250;

/**
 * A rough time, always shown as an estimate: walking under 1.5 km (4.5 km/h), otherwise driving (45 km/h); both
 * add 30% for roads not being straight lines. Null beyond `MAX_ESTIMATE_KM`, where it would be absurd.
 */
export function roughMinutes(km: number): { minutes: number; walk: boolean } | null {
  if (km > MAX_ESTIMATE_KM) return null;
  const walk = km < 1.5;
  const minutes = Math.max(1, Math.round(((km * 1.3) / (walk ? 4.5 : 45)) * 60));
  return { minutes, walk };
}

/** True or false only when a source says so; null when nobody checked. */
export function openOnWeekday(place: Place, weekday: Weekday): boolean | null {
  const opening = place.opening;
  if (!opening) return null;
  if (opening.kind === "public") return true;
  return !opening.closedWeekdays.includes(weekday);
}

export const PLACE_FILTERS = [
  "stroller",
  "playground",
  "toilets",
  "changingTable",
  "parking",
  "food",
  "indoor",
  "outdoor",
  "openSaturday",
  "openSunday",
] as const;

export type PlaceFilter = (typeof PLACE_FILTERS)[number];

/** A filter passes only on a known yes: a partial stroller route or an unchecked opening does not count. */
export function matchesFilter(place: Place, filter: PlaceFilter): boolean {
  switch (filter) {
    case "stroller":
      return place.stroller === "yes";
    case "indoor":
      return place.setting === "indoor" || place.setting === "both";
    case "outdoor":
      return place.setting === "outdoor" || place.setting === "both";
    case "openSaturday":
      return openOnWeekday(place, 6) === true;
    case "openSunday":
      return openOnWeekday(place, 0) === true;
    default:
      return place.amenities[filter];
  }
}

export function filterPlaces(places: readonly Place[], active: readonly PlaceFilter[]): Place[] {
  return places.filter((place) => active.every((filter) => matchesFilter(place, filter)));
}
