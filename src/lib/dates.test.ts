import { describe, expect, it } from "vitest";
import { addDays, inclusiveDays, italySundayClosure, rangeParts, shortDate, weekdayName } from "./dates";

describe("sample trip calendar", () => {
  it("counts 14–28 August 2027 as fifteen days", () => {
    expect(inclusiveDays("2027-08-14", "2027-08-28")).toBe(15);
  });

  it("lands both ends on Saturday", () => {
    expect(weekdayName("2027-08-14")).toBe("שבת");
    expect(weekdayName("2027-08-28")).toBe("שבת");
  });

  it("splits the numeric range from the Hebrew month", () => {
    expect(rangeParts("2027-08-14", "2027-08-28")).toEqual({
      numeric: "14–28",
      rest: "באוגוסט 2027",
    });
  });

  it("steps a calendar day and flags Italian Sundays", () => {
    expect(addDays("2027-08-14", 1)).toBe("2027-08-15");
    expect(shortDate("2027-08-15")).toBe("15.8");
    expect(italySundayClosure("2027-08-14")).toBeNull();
    expect(italySundayClosure("2027-08-15")).toMatch(/ראשון/);
    expect(italySundayClosure("2027-08-22")).toMatch(/חנויות/);
  });
});
