import { describe, expect, it } from "vitest";
import { matchesQuery, normalizeSearch } from "./search";

describe("normalizeSearch", () => {
  it("drops niqqud, Latin accents and case, and unifies apostrophes", () => {
    expect(normalizeSearch("גַּן ג׳וּסְטִי")).toBe("גן ג'וסטי");
    expect(normalizeSearch("Museum Gherdëina")).toBe("museum gherdeina");
    expect(normalizeSearch("  House  Flëures ")).toBe("house fleures");
    expect(normalizeSearch("גן ג’וסטי")).toBe("גן ג'וסטי");
  });
});

describe("matchesQuery", () => {
  const fields = ["גן ג'וסטי", "Giardino Giusti", "ורונה", "Verona", "בחוץ", "עגלה"];
  it("matches Hebrew with niqqud, Latin in any case, and several words in any order", () => {
    expect(matchesQuery("גָּן", fields)).toBe(true);
    expect(matchesQuery("GIUSTI", fields)).toBe(true);
    expect(matchesQuery("verona giardino", fields)).toBe(true);
    expect(matchesQuery("עגלה בחוץ", fields)).toBe(true);
  });
  it("needs every word, and an empty query matches everything", () => {
    expect(matchesQuery("giusti museo", fields)).toBe(false);
    expect(matchesQuery("   ", fields)).toBe(true);
  });
});
