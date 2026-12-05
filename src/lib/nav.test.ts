import { describe, expect, it } from "vitest";
import { hashFor, parseHash, tabFromHash } from "./nav";

describe("tabFromHash", () => {
  it("opens the route when the hash is empty or unknown", () => {
    expect(tabFromHash("")).toBe("route");
    expect(tabFromHash("#")).toBe("route");
    expect(tabFromHash("#nope")).toBe("route");
  });

  it("reads the four tabs and ignores a query", () => {
    expect(tabFromHash("#day")).toBe("day");
    expect(tabFromHash("#places?x=1")).toBe("places");
    expect(tabFromHash("#more")).toBe("more");
    expect(tabFromHash("#route")).toBe("route");
  });

  it("round-trips a tab into a hash", () => {
    expect(tabFromHash(hashFor("day"))).toBe("day");
  });

  it("keeps a day index on the day tab", () => {
    expect(parseHash("#day/4")).toEqual({ tab: "day", day: 4, area: null });
    expect(parseHash("#day/0")).toEqual({ tab: "day", day: 0, area: null });
    expect(parseHash("#day/nope")).toEqual({ tab: "day", day: 0, area: null });
    expect(hashFor("day", 4)).toBe("#day/4");
    expect(hashFor("day", 0)).toBe("#day");
  });

  it("keeps the chosen area on the places tab", () => {
    expect(parseHash("#places/riva").area).toBe("riva");
    expect(parseHash("#places").area).toBeNull();
    expect(parseHash("#day/riva").area).toBeNull();
    expect(hashFor("places", 0, "dolomites")).toBe("#places/dolomites");
    expect(hashFor("places")).toBe("#places");
  });
});
