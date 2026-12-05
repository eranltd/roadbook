import { describe, expect, it } from "vitest";
import { hashFor, tabFromHash } from "./nav";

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
});
