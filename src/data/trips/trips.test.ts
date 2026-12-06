import { describe, expect, it } from "vitest";
import { validateTrip } from "../../domain/validate";
import { basePhoto } from "../photos";
import { TRIPS, TRIP_SLUGS, findTrip } from ".";

describe("trips registry", () => {
  it("has unique slugs and finds each trip", () => {
    expect(new Set(TRIP_SLUGS).size).toBe(TRIPS.length);
    for (const slug of TRIP_SLUGS) expect(findTrip(slug)?.slug).toBe(slug);
    expect(findTrip("nope")).toBeUndefined();
  });

  for (const entry of TRIPS) {
    describe(entry.slug, () => {
      it("is a valid trip whose route nights match its days", () => {
        expect(validateTrip(entry.trip)).toEqual([]);
        expect(entry.areas.reduce((sum, area) => sum + area.nights, 0)).toBe(entry.trip.days.length - 1);
      });

      it("has a photo for the picker, a frame per area and base, and a stop per area", () => {
        expect(basePhoto(entry.photoBaseId)?.alt).toBeTruthy();
        for (const area of entry.areas) expect(entry.map.areaFrame[area.id], area.id).toBeDefined();
        for (const base of entry.trip.bases) expect(entry.map.baseFrame[base.id], base.id).toBeDefined();
        expect(entry.map.stops.map((stop) => stop.areaId)).toEqual(entry.areas.map((area) => area.id));
      });

      it("keeps places in the trip's bases with ids unique", () => {
        const bases = new Set(entry.trip.bases.map((base) => base.id));
        for (const place of entry.trip.places) expect(bases.has(place.baseId), place.id).toBe(true);
        expect(new Set(entry.trip.places.map((place) => place.id)).size).toBe(entry.trip.places.length);
      });
    });
  }

  it("publishes no personal data from the Austria sheet", () => {
    const austria = JSON.stringify(findTrip("austria"));
    for (const word of ["שנת״צ", "הזמנה 1", "TLV", "@", "€", "צ'ק-אין"]) {
      expect(austria.includes(word), word).toBe(false);
    }
  });
});
