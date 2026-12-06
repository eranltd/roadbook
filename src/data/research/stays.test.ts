import { describe, expect, it } from "vitest";
import { SAMPLE_TRIP } from "../sample/trip";
import { AREAS } from "./stays";

describe("researched stays", () => {
  it("covers every night of the trip, starting in Verona", () => {
    expect(AREAS.reduce((sum, area) => sum + area.nights, 0)).toBe(SAMPLE_TRIP.days.length - 1);
    expect(AREAS[0]?.id).toBe("verona");
  });

  it("offers 3 or 4 places per area with exactly one pick", () => {
    for (const area of AREAS) {
      expect(area.stays.length).toBeGreaterThanOrEqual(3);
      expect(area.stays.length).toBeLessThanOrEqual(4);
      expect(area.stays.filter((stay) => stay.pick)).toHaveLength(1);
    }
  });

  it("gives every price a source, a link and the day it was read, or says why there is none", () => {
    for (const stay of AREAS.flatMap((area) => area.stays)) {
      expect(stay.url).toMatch(/^https:\/\//);
      if (stay.price) {
        expect(stay.price.source).not.toBe("");
        expect(stay.price.sourceUrl).toMatch(/^https:\/\//);
        expect(stay.price.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      } else {
        expect(stay.noPrice).toBeTruthy();
      }
    }
  });
});
