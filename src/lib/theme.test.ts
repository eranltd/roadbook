import { describe, expect, it } from "vitest";
import { THEME_COLOR, themeFromStored } from "./theme";

describe("themeFromStored", () => {
  it("keeps dark as the brand default", () => {
    expect(themeFromStored(null)).toBe("dark");
    expect(themeFromStored("dark")).toBe("dark");
    expect(themeFromStored("nope")).toBe("dark");
  });

  it("accepts an explicit light choice", () => {
    expect(themeFromStored("light")).toBe("light");
  });

  it("maps each theme to the canvas colour", () => {
    expect(THEME_COLOR.dark).toBe("#07080a");
    expect(THEME_COLOR.light).toBe("#f1f0ec");
  });
});
