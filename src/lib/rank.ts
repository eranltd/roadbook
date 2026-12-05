import type { AreaId } from "./nav";
import { BASE_POINT, type FitLevel, type Place, type PlaceFilters } from "../data/places";

export type FilterId = keyof PlaceFilters;

const FIT_SCORE: Record<FitLevel, number> = { green: 2, yellow: 1, red: 0 };

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = (n: number) => (n * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function familySources(place: Place): Extract<Place["sources"][number], { kind: "family" }>[] {
  return place.sources.filter((source) => source.kind === "family");
}

export function fitScore(place: Place, childIds: string[]): number {
  return childIds.reduce((sum, id) => sum + (FIT_SCORE[place.fit[id]?.level ?? "red"] ?? 0), 0);
}

/** Named family sources, then fit across the children, then distance from the area base. */
export function rankPlaces(places: Place[], area: AreaId, childIds: string[]): Place[] {
  const base = BASE_POINT[area];
  return [...places].sort((a, b) => {
    const bySource = familySources(b).length - familySources(a).length;
    if (bySource) return bySource;
    const byFit = fitScore(b, childIds) - fitScore(a, childIds);
    if (byFit) return byFit;
    return distanceKm(base, a) - distanceKm(base, b);
  });
}

export function filterPlaces(places: Place[], active: FilterId[]): Place[] {
  return places.filter((place) => active.every((id) => place.filters[id]));
}

export function formatKm(km: number): string {
  const rounded = Math.max(0.1, Math.round(km * 10) / 10);
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  return `${text} ק״מ`;
}
