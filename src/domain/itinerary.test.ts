import { describe, expect, it } from "vitest";
import { buildItinerary, clampDayIndex, shoppingDaysClosed } from "./itinerary";
import { makeDay, makeTrip } from "./test/makeTrip";

describe("buildItinerary", () => {
  it("is as long as the day plans, ending on the last one", () => {
    const itinerary = buildItinerary(makeTrip(), "2027-08-14");
    expect(itinerary.days.map((day) => day.date)).toEqual(["2027-08-14", "2027-08-15", "2027-08-16"]);
    expect(itinerary.end).toBe("2027-08-16");
  });

  it("recomputes weekdays from a shifted start", () => {
    const trip = makeTrip({ days: Array.from({ length: 15 }, () => makeDay()) });
    const shifted = buildItinerary(trip, "2027-08-16");
    expect(shifted.days[0]?.weekday).toBe(1);
    expect(shifted.end).toBe("2027-08-30");
    expect(shifted.days.at(-1)?.weekday).toBe(1);
  });

  it("attaches each day's base and refuses an unknown one", () => {
    expect(buildItinerary(makeTrip(), "2027-08-14").days[0]?.base.id).toBe("lake");
    expect(() => buildItinerary(makeTrip({ days: [makeDay({ baseId: "nowhere" })] }), "2027-08-14")).toThrow(/nowhere/);
  });
});

describe("shoppingDaysClosed", () => {
  const trip = makeTrip({ days: [makeDay(), makeDay({ needsShops: true }), makeDay()] });

  it("is empty when the shopping day is open", () => {
    expect(shoppingDaysClosed(buildItinerary(trip, "2027-08-15"))).toEqual([]);
  });

  it("flags a shopping day on a Sunday or a holiday", () => {
    expect(shoppingDaysClosed(buildItinerary(trip, "2027-08-21")).map((day) => day.date)).toEqual(["2027-08-22"]);
    expect(shoppingDaysClosed(buildItinerary(trip, "2028-08-14")).map((day) => day.closure)).toEqual([
      { kind: "holiday", holiday: "ferragosto" },
    ]);
  });
});

describe("clampDayIndex", () => {
  const itinerary = buildItinerary(makeTrip(), "2027-08-14");

  it("keeps an index inside the trip", () => {
    expect(clampDayIndex(-1, itinerary)).toBe(0);
    expect(clampDayIndex(1, itinerary)).toBe(1);
    expect(clampDayIndex(20, itinerary)).toBe(2);
  });
});
