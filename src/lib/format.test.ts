import { describe, expect, it } from "vitest";
import { childLabel, closureText, formatDuration, formatKm } from "./format";

describe("format", () => {
  it("labels a child by gender and age on the day", () => {
    expect(childLabel({ id: "a", gender: "girl", birthDate: "2022-03-10" }, "2027-08-14")).toBe("בת 5");
    expect(childLabel({ id: "b", gender: "boy", birthDate: "2024-09-01" }, "2027-08-14")).toBe("בן 2");
  });

  it("writes drive times the way people say them", () => {
    expect(formatDuration(20)).toBe("20 דק׳");
    expect(formatDuration(60)).toBe("שעה");
    expect(formatDuration(75)).toBe("שעה ו־15 דק׳");
    expect(formatDuration(150)).toBe("שעתיים ו־30 דק׳");
    expect(formatDuration(180)).toBe("3 שעות");
  });

  it("rounds distance to a tenth, and never shows a made-up minimum", () => {
    expect(formatKm(0.02)).toBe("פחות מ־100 מ׳");
    expect(formatKm(1.04)).toBe("1 ק״מ");
    expect(formatKm(12.36)).toBe("12.4 ק״מ");
  });

  it("names Ferragosto in the closure warning", () => {
    expect(closureText({ kind: "holiday", holiday: "ferragosto" })).toMatch(/פרראגוסטו/);
  });
});
