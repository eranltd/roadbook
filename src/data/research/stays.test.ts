import { describe, expect, it } from "vitest";
import { SAMPLE_TRIP } from "../sample/trip";
import { AREAS, EUR_USD, formatUsdPerNight, usdPerNight, type PriceInfo } from "./stays";

describe("researched stays", () => {
  it("covers every night of the trip, starting at Lake Garda (the flight lands at Verona, with no night there)", () => {
    expect(AREAS.reduce((sum, area) => sum + area.nights, 0)).toBe(SAMPLE_TRIP.days.length - 1);
    expect(AREAS[0]?.id).toBe("garda");
  });

  it("offers 2 to 4 places per area with exactly one pick", () => {
    for (const area of AREAS) {
      expect(area.stays.length).toBeGreaterThanOrEqual(2);
      expect(area.stays.length).toBeLessThanOrEqual(4);
      expect(area.stays.filter((stay) => stay.pick)).toHaveLength(1);
    }
  });

  it("gives every price a source, a link and the day it was read, or says why there is none", () => {
    for (const stay of AREAS.flatMap((area) => area.stays)) {
      if (stay.url) expect(stay.url).toMatch(/^https:\/\//);
      if (stay.price) {
        expect(stay.price.source).not.toBe("");
        if (stay.price.sourceUrl) expect(stay.price.sourceUrl).toMatch(/^https:\/\//);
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
    if (!riva?.price) throw new Error("needs the euro quote");
    expect(usdPerNight(riva.price)).toEqual({ from: 397 });
    expect(formatUsdPerNight(riva.price)).toBe("$397");
  });

  it("keeps both ends of a per-night range", () => {
    const range: PriceInfo = {
      basis: "טווח לדוגמה",
      source: "בדיקה",
      checked: "2026-12-13",
      estimate: true,
      original: { currency: "EUR", amount: 1500, to: 2400, nights: 10 },
      rate: EUR_USD,
    };
    expect(usdPerNight(range)).toEqual({ from: 162, to: 259 });
    expect(formatUsdPerNight(range)).toBe("$162–$259");
  });

  it("splits the 11 Dolomites nights into 8 in a cabin and 3 at Kronplatz, 14 nights in all", () => {
    expect(AREAS.map((area) => [area.id, area.nights])).toEqual([
      ["garda", 3],
      ["dolomites", 8],
      ["kronplatz", 3],
    ]);
    const legs = AREAS.filter((area) => area.leg);
    expect(legs.map((area) => [area.leg?.fromNight, area.nights, area.leg?.total])).toEqual([
      [1, 8, 11],
      [9, 3, 11],
    ]);
  });

  it("prices Falkensteiner Kronplatz as Eran's research gave it: EUR 2,400 or 2,643 for 3 nights, 2+2", () => {
    const kronplatz = AREAS.find((area) => area.id === "kronplatz");
    const falken = kronplatz?.stays.find((stay) => stay.id === "falkensteiner-kronplatz");
    const huber = kronplatz?.stays.find((stay) => stay.id === "hotel-huber");
    expect(falken?.pick).toBe(true);
    expect(falken?.price?.original).toEqual({ currency: "EUR", amount: 2400, nights: 3 });
    expect(falken?.price?.alsoQuoted).toEqual([expect.objectContaining({ amount: 2643 })]);
    expect(falken?.price?.checked).toBe("2026-12-13");
    expect(falken?.price?.source).toBe("מחקר טיול הדולומיטים");
    expect(falken?.coords?.approximate).toBeUndefined();
    expect(falken?.url).toBe("https://www.falkensteiner.com/en/hotel-kronplatz");
    expect(huber?.pick).toBeUndefined();
    expect(huber?.price?.original).toEqual({ currency: "EUR", amount: 2802, nights: 3 });
    expect(huber?.price?.alsoQuoted).toEqual([expect.objectContaining({ amount: 3870 })]);
    // Nothing the research did not say: no site, no pin, every amenity but meals unlisted.
    expect(huber?.url).toBeUndefined();
    expect(huber?.coords).toBeUndefined();
    expect(huber?.amenities.pool.state).toBe("unlisted");
    expect(usdPerNightOf(falken)).toBe("$864");
  });
});

function usdPerNightOf(stay: { price: Parameters<typeof formatUsdPerNight>[0] | null } | undefined) {
  return stay?.price ? formatUsdPerNight(stay.price) : undefined;
}
