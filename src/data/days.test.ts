import { describe, expect, it } from "vitest";
import { SAMPLE_TRIP } from "./sampleTrip";
import { clampDay, datedDays, DAY_TEMPLATES, shoppingOnSunday } from "./days";

describe("sample days", () => {
  const days = datedDays(SAMPLE_TRIP.start);

  it("covers the whole trip, Saturday to Saturday", () => {
    expect(DAY_TEMPLATES).toHaveLength(15);
    expect(days[0]?.iso).toBe("2027-08-14");
    expect(days[14]?.iso).toBe("2027-08-28");
    expect(days[0]?.weekday).toBe("שבת");
    expect(days[14]?.weekday).toBe("שבת");
  });

  it("walks Verona, then the lake, then the Dolomites", () => {
    expect(days.filter((d) => d.baseId === "verona")).toHaveLength(2);
    expect(days.filter((d) => d.baseId === "riva")).toHaveLength(5);
    expect(days.filter((d) => d.baseId === "dolomites")).toHaveLength(8);
    expect(days[2]?.transfer).toMatch(/ורונה/);
    expect(days[7]?.baseId).toBe("dolomites");
  });

  it("warns on the two Italian Sundays only", () => {
    const closed = days.filter((d) => d.closure);
    expect(closed.map((d) => d.iso)).toEqual(["2027-08-15", "2027-08-22"]);
  });

  it("gives every day a main plan, an alternative, a rain plan, and both naps", () => {
    for (const day of days) {
      expect(day.main.title.length).toBeGreaterThan(0);
      expect(day.alt.title.length).toBeGreaterThan(0);
      expect(day.rain.title.length).toBeGreaterThan(0);
      expect(day.naps.map((n) => n.childId).sort()).toEqual(["age2", "age5"]);
      expect(day.meals.dinner.length).toBeGreaterThan(0);
    }
  });

  it("warns when the shopping day lands on Sunday", () => {
    expect(shoppingOnSunday("2027-08-14")).toHaveLength(0);
    const hit = shoppingOnSunday("2027-08-16");
    expect(hit).toHaveLength(1);
    expect(hit[0]?.iso).toBe("2027-08-22");
    expect(hit[0]?.closure).toMatch(/ראשון/);
  });

  it("clamps a bad index", () => {
    expect(clampDay(-1, 15)).toBe(0);
    expect(clampDay(20, 15)).toBe(14);
    expect(clampDay(4, 15)).toBe(4);
  });
});
