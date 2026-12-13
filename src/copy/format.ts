import { ageOn, toLocalDate } from "../domain/calendar";
import type { Closure } from "../domain/closures";
import type { Child, IsoDate, Weekday } from "../domain/types";
import { he } from "./he";

/** Hebrew dates, numbers and durations. Intl does the calendar; only the grammar Intl lacks is spelled out. */

const LOCALE = "he-IL";

const weekdayLong = new Intl.DateTimeFormat(LOCALE, { weekday: "long" });
const weekdayNarrow = new Intl.DateTimeFormat(LOCALE, { weekday: "narrow" });
const dayMonth = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "numeric" });
const fullDate = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "long", year: "numeric" });
const kilometers = new Intl.NumberFormat(LOCALE, { style: "unit", unit: "kilometer", maximumFractionDigits: 1 });
const farKilometers = new Intl.NumberFormat(LOCALE, { style: "unit", unit: "kilometer", maximumFractionDigits: 0 });
const meters = new Intl.NumberFormat(LOCALE, { style: "unit", unit: "meter" });

/** "יום שני" */
export function weekdayName(iso: IsoDate): string {
  return weekdayLong.format(toLocalDate(iso));
}

/** 2023-01-01 was a Sunday, so day 1 + n of that month is weekday n. */
export function weekdayNameOf(weekday: Weekday): string {
  return weekdayLong.format(new Date(2023, 0, 1 + weekday));
}

/** "ב׳" */
export function shortWeekday(iso: IsoDate): string {
  return weekdayNarrow.format(toLocalDate(iso));
}

/** "14.8" */
export function shortDate(iso: IsoDate): string {
  return dayMonth.format(toLocalDate(iso));
}

export type DateRangeText = {
  /** "14–28" when both ends share a month, so the UI can set it large and keep it LTR. */
  days: string | null;
  /** The rest ("באוגוסט 2027"), or the whole range when the months differ. */
  rest: string;
};

export function dateRange(start: IsoDate, end: IsoDate): DateRangeText {
  const parts = fullDate.formatRangeToParts(toLocalDate(start), toLocalDate(end));
  const monthIndex = parts.findIndex((part) => part.type === "month");
  const sameMonth = parts[monthIndex]?.source === "shared";
  if (!sameMonth) return { days: null, rest: parts.map((part) => part.value).join("") };
  const lastDay = parts.findIndex((part) => part.type === "day" && part.source === "endRange");
  return {
    days: parts
      .slice(0, lastDay + 1)
      .map((part) => part.value)
      .join(""),
    rest: parts
      .slice(lastDay + 1)
      .map((part) => part.value)
      .join("")
      .trim(),
  };
}

/**
 * How far something is from the person, from a real position: "ממש לידך", "350 מ׳ ממך" (to the nearest 10 m under
 * a kilometre), "2.4 ק״מ ממך" under 10 km, then whole kilometres with a thousands separator, "2,640 ק״מ ממך".
 */
export function formatFromYou(km: number): string {
  const nearest10 = Math.round((km * 1000) / 10) * 10;
  if (nearest10 < 10) return he.places.hereNow;
  if (nearest10 < 1000) return he.places.fromYou(meters.format(nearest10));
  return he.places.fromYou((km < 10 ? kilometers : farKilometers).format(km));
}

/** "20 דק׳", "שעה ו־15 דק׳", "שעתיים". Hebrew dual and the joined "ו־" are not in Intl. */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} דק׳`;
  const hoursText = hours === 1 ? "שעה" : hours === 2 ? "שעתיים" : `${hours} שעות`;
  return rest === 0 ? hoursText : `${hoursText} ו־${rest} דק׳`;
}

/** "17–25 באוגוסט 2027", or the whole range written out when the months differ. */
export function rangeText(start: IsoDate, end: IsoDate): string {
  const { days, rest } = dateRange(start, end);
  return days ? `${days} ${rest}` : rest;
}

/** "2 מבוגרים ו־2 ילדים (גילאי 5, 2)", "3 מבוגרים", "מבוגר אחד וילד/ה אחד/ת (4)": who travels, as the family set it. */
export function partyText(adults: number, childAges: readonly number[]): string {
  // An RLM after each comma keeps "6, 4" in reading order inside a Hebrew line.
  const ages = childAges.length ? ` (גילאי ${childAges.join(",\u200f ")})` : "";
  return `${he.picker.summary(adults, childAges.length)}${ages}`;
}

/** "בת 5" / "בן 3", as of a given day. */
export function childLabel(child: Child, on: IsoDate): string {
  const age = ageOn(child.birthDate, on);
  if (child.gender === "any") return `ילד/ה בן/בת ${age}`;
  return `${child.gender === "girl" ? "בת" : "בן"} ${age}`;
}

export function closureText(closure: Closure): string {
  switch (closure.kind) {
    case "holiday":
      return he.shopping.holiday(he.holidays[closure.holiday]);
    case "sunday":
      return he.shopping.sunday;
  }
}

/** "14.8, 22.8" */
export function shortDates(dates: readonly IsoDate[]): string {
  return dates.map(shortDate).join(", ");
}
