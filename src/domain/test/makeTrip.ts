import type { DayPlan, Place, Trip } from "../types";

/** Small hand-built trips for domain tests, independent of the sample data. */

export function makeDay(overrides: Partial<DayPlan> = {}): DayPlan {
  return {
    baseId: "lake",
    main: { title: "main", detail: "" },
    alt: { title: "alt", detail: "" },
    rain: { title: "rain", detail: "" },
    naps: [{ childId: "kid", note: "in the car" }],
    meals: { breakfast: "", lunch: "", dinner: "" },
    drive: { kind: "walk" },
    ...overrides,
  };
}

export function makePlace(overrides: Partial<Place> & Pick<Place, "id">): Place {
  return {
    baseId: "lake",
    name: overrides.id,
    local: overrides.id,
    location: { lat: 45, lng: 10 },
    minAge: 0,
    stroller: "yes",
    setting: "outdoor",
    napNote: "",
    fit: [],
    sources: [],
    amenities: { playground: false, toilets: false, changingTable: false, parking: false, food: false },
    ...overrides,
  };
}

export function makeTrip(overrides: Partial<Trip> = {}): Trip {
  return {
    id: "test-trip",
    title: "test",
    country: "IT",
    start: "2027-08-14",
    bases: [{ id: "lake", name: "lake", local: "Lake", shortLabel: "lake", role: "", location: { lat: 45, lng: 10 } }],
    children: [{ id: "kid", gender: "girl", birthDate: "2022-03-10" }],
    days: [makeDay(), makeDay(), makeDay()],
    places: [],
    ...overrides,
  };
}
