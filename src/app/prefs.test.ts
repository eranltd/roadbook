import { describe, expect, it } from "vitest";
import { parsePrefs } from "./prefs";

const slugs = ["austria", "dolomites"];
const good = { v: 1, slug: "austria", adults: 2, childAges: [5, 2] };

describe("parsePrefs", () => {
  it("accepts a well-formed value and copies it", () => {
    expect(parsePrefs(good, slugs)).toEqual(good);
    expect(parsePrefs({ ...good, childAges: [] }, slugs)).toEqual({ ...good, childAges: [] });
  });

  it("rejects old versions, unknown trips, extra or missing keys, and out-of-range numbers", () => {
    for (const bad of [
      null,
      "x",
      [],
      { ...good, v: 0 },
      { ...good, slug: "paris" },
      { ...good, extra: true },
      { v: 1, slug: "austria", adults: 2 },
      { ...good, adults: 0 },
      { ...good, adults: 2.5 },
      { ...good, childAges: [18] },
      { ...good, childAges: [-1] },
      { ...good, childAges: ["5"] },
      { ...good, childAges: [1, 2, 3, 4, 5, 6, 7] },
    ]) {
      expect(parsePrefs(bad, slugs), JSON.stringify(bad)).toBeNull();
    }
  });
});
