import { describe, expect, it } from "vitest";
import { SAMPLE_TRIP } from "../data/sample/trip";
import { makeDay, makePlace, makeTrip } from "./test/makeTrip";
import { validateTrip } from "./validate";

describe("validateTrip", () => {
  it("finds nothing wrong with the sample trip", () => {
    expect(validateTrip(SAMPLE_TRIP)).toEqual([]);
  });

  it("reports references to bases and children that do not exist", () => {
    const trip = makeTrip({
      days: [makeDay({ baseId: "ghost", naps: [{ childId: "nobody", note: "x" }] })],
      places: [makePlace({ id: "p", fit: [{ childId: "nobody", level: "green", note: "" }] })],
    });
    expect(validateTrip(trip)).toEqual([
      'day 0: unknown base "ghost"',
      'day 0: nap for unknown child "nobody"',
      'place p: fit for unknown child "nobody"',
    ]);
  });

  it("requires a listed opening to cite one of the place's lookups", () => {
    const trip = makeTrip({
      places: [
        makePlace({
          id: "p",
          opening: { kind: "listed", closedWeekdays: [], closedDates: [], sourceUrl: "https://example.org" },
        }),
      ],
    });
    expect(validateTrip(trip)).toEqual([
      'place p: opening cites "https://example.org", which is not among its sources',
    ]);
  });
});
