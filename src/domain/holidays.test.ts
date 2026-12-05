import { describe, expect, it } from "vitest";
import { easterSunday, publicHoliday } from "./holidays";

describe("Italian public holidays", () => {
  it("computes Western Easter", () => {
    expect(easterSunday(2025)).toBe("2025-04-20");
    expect(easterSunday(2026)).toBe("2026-04-05");
    expect(easterSunday(2027)).toBe("2027-03-28");
  });

  it("knows Ferragosto, the fixed holidays and Easter Monday", () => {
    expect(publicHoliday("2027-08-15", "IT")).toBe("ferragosto");
    expect(publicHoliday("2027-12-25", "IT")).toBe("christmas");
    expect(publicHoliday("2027-03-29", "IT")).toBe("easterMonday");
    expect(publicHoliday("2027-08-16", "IT")).toBeNull();
  });
});
