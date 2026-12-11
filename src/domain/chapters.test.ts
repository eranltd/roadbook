import { describe, expect, it } from "vitest";
import { PLACE_ABOUT } from "../data/about/places";
import { TRIPS } from "../data/trips";
import { buildChapters } from "./chapters";
import { buildItinerary } from "./itinerary";
import type { Trip } from "./types";

const chaptersOf = (trip: Trip) => buildChapters(trip, buildItinerary(trip, trip.start).days, PLACE_ABOUT);

describe("buildChapters", () => {
  for (const { slug, trip } of TRIPS) {
    it(`${slug}: one chapter per day, numbered from 1, titled by the plan`, () => {
      const chapters = chaptersOf(trip);
      expect(chapters).toHaveLength(trip.days.length);
      chapters.forEach((chapter, index) => {
        expect(chapter.number).toBe(index + 1);
        expect(chapter.title).toBe(trip.days[index]?.main.title);
        expect(chapter.timeline.map((entry) => entry.slot)).toEqual(
          trip.days[index]?.naps.length ? ["morning", "nap", "noon", "evening"] : ["morning", "noon", "evening"],
        );
      });
    });

    it(`${slug}: attractions are the stops' places, once each, with fit notes as they are`, () => {
      for (const chapter of chaptersOf(trip)) {
        const ids = chapter.attractions.map((item) => item.place.id);
        expect(new Set(ids).size).toBe(ids.length);
        for (const item of chapter.attractions) {
          const fits = item.place.fit.filter((fit) => fit.level === "fits").map((fit) => fit.note);
          expect(item.love.map((note) => note.note).every((note) => fits.includes(note))).toBe(true);
          expect(item.about).toBe(PLACE_ABOUT[item.place.id]);
        }
      }
    });
  }

  it("merges identical notes, keeps the role, and leaves a place without a page undescribed", () => {
    const base = TRIPS[0]?.trip;
    if (!base) throw new Error("no trip");
    const place = {
      ...base.places[0]!,
      id: "x",
      fit: [
        { childId: "a", level: "fits" as const, note: "same" },
        { childId: "b", level: "fits" as const, note: "same" },
        { childId: "c", level: "caveat" as const, note: "steps" },
      ],
    };
    const day = {
      ...base.days[0]!,
      main: { title: "t", detail: " ", placeIds: ["x", "x"] },
      alt: { title: "a", detail: "", placeIds: ["x"] },
    };
    const trip: Trip = { ...base, places: [place], days: [day] };
    const [chapter] = buildChapters(trip, buildItinerary(trip, trip.start).days, {});
    expect(chapter?.summary).toBeNull();
    expect(chapter?.attractions).toHaveLength(1);
    expect(chapter?.attractions[0]).toMatchObject({
      role: "main",
      love: [{ childIds: ["a", "b"], note: "same" }],
      careful: [{ childIds: ["c"], note: "steps" }],
    });
    expect(chapter?.attractions[0]?.about).toBeUndefined();
  });
});

describe("PLACE_ABOUT", () => {
  const allPlaces = TRIPS.flatMap((entry) => entry.trip.places.map((place) => place.id));
  it("describes only real places, unique across trips, each with a dated source", () => {
    expect(new Set(allPlaces).size).toBe(allPlaces.length);
    for (const [id, about] of Object.entries(PLACE_ABOUT)) {
      expect(allPlaces, id).toContain(id);
      expect(about.text.length).toBeGreaterThan(20);
      expect(about.sources.length).toBeGreaterThan(0);
      for (const source of about.sources) {
        expect(source.url).toMatch(/^https:\/\//);
        expect(source.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });
});
