import { describe, expect, it } from "vitest";
import { rangeParts, shortDate, weekdayName } from "./dates";

describe("Hebrew date labels", () => {
  it("names the weekday", () => {
    expect(weekdayName("2027-08-14")).toBe("שבת");
    expect(weekdayName("2027-08-16")).toBe("יום שני");
  });

  it("keeps the numeric run apart from the month, within one month and across two", () => {
    expect(rangeParts("2027-08-14", "2027-08-28")).toEqual({ numeric: "14–28", rest: "באוגוסט 2027" });
    expect(rangeParts("2027-08-24", "2027-09-07")).toEqual({ numeric: "24 באוגוסט – 7 בספטמבר", rest: "2027" });
  });

  it("writes a short day.month", () => {
    expect(shortDate("2027-08-15")).toBe("15.8");
  });
});
