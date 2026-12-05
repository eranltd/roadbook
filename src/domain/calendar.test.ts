import { describe, expect, it } from "vitest";
import { addDays, ageOn, isIsoDate, monthDayOf, weekdayOf } from "./calendar";

describe("calendar", () => {
  it("accepts real calendar days only", () => {
    expect(isIsoDate("2027-08-14")).toBe(true);
    expect(isIsoDate("2027-02-29")).toBe(false);
    expect(isIsoDate("2027-8-14")).toBe(false);
    expect(isIsoDate("soon")).toBe(false);
  });

  it("steps across month and year ends", () => {
    expect(addDays("2027-08-31", 1)).toBe("2027-09-01");
    expect(addDays("2027-12-31", 1)).toBe("2028-01-01");
    expect(addDays("2027-03-01", -1)).toBe("2027-02-28");
  });

  it("reads the weekday of the calendar day, not of UTC midnight", () => {
    expect(weekdayOf("2027-08-14")).toBe(6);
    expect(weekdayOf("2027-08-15")).toBe(0);
    expect(monthDayOf("2027-08-15")).toBe("08-15");
  });

  it("counts whole years, turning on the birthday", () => {
    expect(ageOn("2022-03-10", "2027-03-09")).toBe(4);
    expect(ageOn("2022-03-10", "2027-03-10")).toBe(5);
    expect(ageOn("2025-01-20", "2027-08-14")).toBe(2);
  });
});
