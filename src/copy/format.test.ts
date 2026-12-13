import { describe, expect, it } from "vitest";
import {
  childLabel,
  closureText,
  dateRange,
  formatDuration,
  formatKm,
  shortDate,
  shortWeekday,
  weekdayName,
  weekdayNameOf,
  partyText,
} from "./format";

describe("partyText", () => {
  it("names the adults and the children with their ages", () => {
    expect(partyText(2, [5, 2])).toBe("2 מבוגרים ו־2 ילדים (גילאי 5,\u200f 2)");
    expect(partyText(1, [4])).toBe("מבוגר אחד וילד/ה אחד/ת (גילאי 4)");
    expect(partyText(3, [])).toBe("3 מבוגרים");
  });
});

describe("Hebrew dates", () => {
  it("names the weekday of a date and of a weekday number", () => {
    expect(weekdayName("2027-08-16")).toBe("יום שני");
    expect(weekdayName("2027-08-14")).toBe("יום שבת");
    expect(weekdayNameOf(0)).toBe("יום ראשון");
    expect(weekdayNameOf(6)).toBe("יום שבת");
  });

  it("writes a short weekday and a short day.month", () => {
    expect(shortWeekday("2027-08-16")).toBe("ב׳");
    expect(shortDate("2027-08-15")).toBe("15.8");
  });

  it("sets apart the day run when the range stays in one month", () => {
    expect(dateRange("2027-08-14", "2027-08-28")).toEqual({ days: "14–28", rest: "באוגוסט 2027" });
  });

  it("keeps a range across two months whole", () => {
    const { days, rest } = dateRange("2027-08-24", "2027-09-07");
    expect(days).toBeNull();
    expect(rest).toMatch(/24.*אוגוסט.*7.*ספטמבר.*2027/);
  });
});

describe("Hebrew numbers and labels", () => {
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

  it("rounds distance to a tenth, and says when it is under 100 m", () => {
    expect(formatKm(0.02)).toBe("פחות מ־100 מ׳");
    expect(formatKm(1.04)).toBe("1 ק״מ");
    expect(formatKm(12.36)).toBe("12.4 ק״מ");
  });

  it("names the holiday in the closure warning", () => {
    expect(closureText({ kind: "holiday", holiday: "ferragosto" })).toBe(
      "פרראגוסטו, חג לאומי. רוב החנויות והסופרים סגורים.",
    );
  });
});
