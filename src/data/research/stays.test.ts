import { describe, expect, it } from "vitest";
import { SAMPLE_TRIP } from "../sample/trip";
import { AREAS, EUR_USD, formatUsdPerNight, usdPerNight } from "./stays";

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
        expect(stay.price.original.nights).toBeGreaterThan(0);
      } else {
        expect(stay.noPrice).toBeTruthy();
      }
    }
  });

  it("shows every priced stay in USD, and stores the EUR rate when the source was in euro", () => {
    for (const stay of AREAS.flatMap((area) => area.stays)) {
      if (!stay.price) continue;
      expect(formatUsdPerNight(stay.price)).toMatch(/^\$\d{1,3}(,\d{3})*(–\$\d{1,3}(,\d{3})*)?$/);
      if (stay.price.original.currency === "EUR") {
        expect("rate" in stay.price && stay.price.rate).toEqual(EUR_USD);
      }
    }
  });

  it("converts a euro quote with the ECB rate and rounds to the nearest dollar", () => {
    const riva = AREAS.flatMap((area) => area.stays).find((stay) => stay.id === "grand-hotel-riva");
    const mastino = AREAS.flatMap((area) => area.stays).find((stay) => stay.id === "mastino");
    if (!riva?.price || !mastino?.price) throw new Error("needs the euro quotes");
    expect(usdPerNight(riva.price)).toEqual({ from: 397 });
    expect(formatUsdPerNight(riva.price)).toBe("$397");
    expect(usdPerNight(mastino.price)).toEqual({ from: 177, to: 289 });
    expect(formatUsdPerNight(mastino.price)).toBe("$177–$289");
  });
});
