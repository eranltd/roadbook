import { describe, expect, it } from "vitest";
import {
  filterPlaces,
  matchesFilter,
  openOnWeekday,
  rankPlaces,
  MAX_ESTIMATE_KM,
  roughMinutes,
  sortPlaces,
  type PlaceSort,
} from "./places";
import { makePlace } from "./test/makeTrip";
import type { FamilySource } from "./types";

const origin = { lat: 45, lng: 10 };
const family = (name: string): FamilySource => ({ kind: "family", name, quote: "" });

describe("rankPlaces", () => {
  it("puts named families first, then fit, then distance", () => {
    const near = { lat: 45.001, lng: 10 };
    const far = { lat: 45.1, lng: 10 };
    const places = [
      makePlace({ id: "far-fits", location: far, fit: [{ childId: "kid", level: "fits", note: "" }] }),
      makePlace({ id: "near-fits", location: near, fit: [{ childId: "kid", level: "fits", note: "" }] }),
      makePlace({ id: "near-meh", location: near, fit: [{ childId: "kid", level: "caveat", note: "" }] }),
      makePlace({ id: "one-family", location: far, sources: [family("a")] }),
      makePlace({ id: "two-families", location: far, sources: [family("a"), family("b")] }),
    ];
    expect(rankPlaces(places, origin, ["kid"]).map((place) => place.id)).toEqual([
      "two-families",
      "one-family",
      "near-fits",
      "far-fits",
      "near-meh",
    ]);
  });
});

describe("filters", () => {
  it("counts only a full stroller route", () => {
    expect(matchesFilter(makePlace({ id: "a", stroller: "yes" }), "stroller")).toBe(true);
    expect(matchesFilter(makePlace({ id: "b", stroller: "partial" }), "stroller")).toBe(false);
  });

  it("treats an unchecked opening as unknown, not as open", () => {
    expect(openOnWeekday(makePlace({ id: "a" }), 0)).toBeNull();
    expect(matchesFilter(makePlace({ id: "a" }), "openSunday")).toBe(false);
    expect(matchesFilter(makePlace({ id: "b", opening: { kind: "public" } }), "openSunday")).toBe(true);
  });

  it("reads closed weekdays from a listed opening", () => {
    const mondays = makePlace({
      id: "museum",
      opening: { kind: "listed", closedWeekdays: [1], closedDates: [], sourceUrl: "https://example.org" },
    });
    expect(openOnWeekday(mondays, 1)).toBe(false);
    expect(openOnWeekday(mondays, 0)).toBe(true);
  });

  it("combines filters with AND", () => {
    const places = [
      makePlace({
        id: "both",
        setting: "both",
        amenities: { playground: true, toilets: true, changingTable: false, parking: false, food: false },
      }),
      makePlace({
        id: "outside",
        setting: "outdoor",
        amenities: { playground: true, toilets: true, changingTable: false, parking: false, food: false },
      }),
    ];
    expect(filterPlaces(places, ["playground", "indoor"]).map((place) => place.id)).toEqual(["both"]);
  });
});

describe("sortPlaces and roughMinutes", () => {
  const origin = { lat: 45, lng: 10 };
  const near = makePlace({
    id: "near",
    location: { lat: 45.001, lng: 10 },
    fit: [{ childId: "kid", level: "caveat", note: "" }],
  });
  const far = makePlace({
    id: "far",
    location: { lat: 45.05, lng: 10 },
    fit: [{ childId: "kid", level: "fits", note: "" }],
    sources: [{ kind: "family", name: "x", quote: "y" }],
  });

  it("sorts by recommendation, by distance, or by fit for the kids", () => {
    const ids = (sort: PlaceSort) => sortPlaces([near, far], sort, origin, ["kid"], origin).map((place) => place.id);
    expect(ids("recommended")).toEqual(["far", "near"]);
    expect(ids("closest")).toEqual(["near", "far"]);
    expect(ids("kids")).toEqual(["far", "near"]);
  });

  it("sorts closest by the person's real position, not the base", () => {
    const user = { lat: 45.06, lng: 10 }; // beside "far", 6 km from the base
    const ids = (sort: PlaceSort, at: typeof user | null) =>
      sortPlaces([near, far], sort, origin, ["kid"], at).map((place) => place.id);
    expect(ids("closest", user)).toEqual(["far", "near"]);
    expect(ids("closest", origin)).toEqual(["near", "far"]);
  });

  it("never invents a nearest: with no position, closest is the recommended order", () => {
    const closest = sortPlaces([near, far], "closest", origin, ["kid"], null).map((place) => place.id);
    expect(closest).toEqual(["far", "near"]);
  });

  it("walks short distances and drives longer ones", () => {
    expect(roughMinutes(1)).toEqual({ minutes: 17, walk: true });
    expect(roughMinutes(15)).toEqual({ minutes: 26, walk: false });
  });

  it("gives no walking or driving time beyond a regional distance", () => {
    expect(roughMinutes(MAX_ESTIMATE_KM)).not.toBeNull();
    expect(roughMinutes(MAX_ESTIMATE_KM + 1)).toBeNull();
    expect(roughMinutes(2640)).toBeNull();
  });
});
