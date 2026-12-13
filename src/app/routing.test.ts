import { describe, expect, it } from "vitest";
import { hrefFor, parseRoute, setTripSlugs, slugOf, type Route } from "./routing";

describe("parseRoute", () => {
  it("opens the route tab for an empty or unknown hash", () => {
    expect(parseRoute("")).toEqual({ tab: "route" });
    expect(parseRoute("#")).toEqual({ tab: "route" });
    expect(parseRoute("#nope")).toEqual({ tab: "route" });
    expect(parseRoute("#%E0%A4%A")).toEqual({ tab: "route" });
  });

  it("reads a day index and falls back to the first day", () => {
    expect(parseRoute("#day/4")).toEqual({ tab: "day", day: 4 });
    expect(parseRoute("#day")).toEqual({ tab: "day", day: 0 });
    expect(parseRoute("#day/-2")).toEqual({ tab: "day", day: 0 });
    expect(parseRoute("#day/nope")).toEqual({ tab: "day", day: 0 });
  });

  it("reads an old chapter link (#day/n/read) as the same day", () => {
    expect(parseRoute("#day/3/read")).toEqual({ tab: "day", day: 3 });
    expect(parseRoute("#day/read")).toEqual({ tab: "day", day: 0 });
  });

  it("reads a base on the places tab and ignores a query", () => {
    expect(parseRoute("#places/riva?x=1")).toEqual({ tab: "places", baseId: "riva" });
    expect(parseRoute("#places")).toEqual({ tab: "places", baseId: null });
    expect(parseRoute("#more")).toEqual({ tab: "more" });
    expect(parseRoute("#stays/garda")).toEqual({ tab: "stays", areaId: "garda" });
    expect(parseRoute("#stays")).toEqual({ tab: "stays", areaId: null });
  });
});

describe("hrefFor", () => {
  it("round-trips every route", () => {
    const routes: Route[] = [
      { tab: "route" },
      { tab: "day", day: 0 },
      { tab: "day", day: 6 },
      { tab: "places", baseId: null },
      { tab: "places", baseId: "dolomites" },
      { tab: "stays", areaId: null },
      { tab: "stays", areaId: "dolomites" },
      { tab: "more" },
    ];
    for (const route of routes) expect(parseRoute(hrefFor(route))).toEqual(route);
  });
});

describe("trip slugs", () => {
  it("reads the route under a known slug and writes links inside the open trip", () => {
    setTripSlugs(["austria", "dolomites"], "austria");
    expect(slugOf("#austria/stays/budapest")).toBe("austria");
    expect(slugOf("#stays/budapest")).toBeNull();
    expect(parseRoute("#austria/stays/budapest")).toEqual({ tab: "stays", areaId: "budapest" });
    expect(hrefFor({ tab: "day", day: 2 })).toBe("#austria/day/2");
    expect(parseRoute(hrefFor({ tab: "places", baseId: "balaton" }))).toEqual({ tab: "places", baseId: "balaton" });
    setTripSlugs([], null);
  });
});
