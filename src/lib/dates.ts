import { toLocalDate } from "../domain/calendar";
import type { IsoDate, Weekday } from "../domain/types";

/** Hebrew calendar labels. */

const WEEKDAY = ["יום ראשון", "יום שני", "יום שלישי", "יום רביעי", "יום חמישי", "יום שישי", "שבת"] as const;

const WEEKDAY_SHORT = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳", "ו׳", "שבת"] as const;

const MONTH = [
  "בינואר",
  "בפברואר",
  "במרץ",
  "באפריל",
  "במאי",
  "ביוני",
  "ביולי",
  "באוגוסט",
  "בספטמבר",
  "באוקטובר",
  "בנובמבר",
  "בדצמבר",
] as const;

export function weekdayLabel(weekday: Weekday): string {
  return WEEKDAY[weekday];
}

export function weekdayName(iso: IsoDate): string {
  return WEEKDAY[toLocalDate(iso).getDay()] ?? "";
}

export function shortWeekday(iso: IsoDate): string {
  return WEEKDAY_SHORT[toLocalDate(iso).getDay()] ?? "";
}

export function shortDate(iso: IsoDate): string {
  const date = toLocalDate(iso);
  return `${date.getDate()}.${date.getMonth() + 1}`;
}

/** The numeric run is separate so the UI can pin it LTR inside Hebrew. */
export function rangeParts(start: IsoDate, end: IsoDate): { numeric: string; rest: string } {
  const a = toLocalDate(start);
  const b = toLocalDate(end);
  const monthA = MONTH[a.getMonth()] ?? "";
  if (a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()) {
    return { numeric: `${a.getDate()}–${b.getDate()}`, rest: `${monthA} ${a.getFullYear()}` };
  }
  const monthB = MONTH[b.getMonth()] ?? "";
  return { numeric: `${a.getDate()} ${monthA} – ${b.getDate()} ${monthB}`, rest: String(b.getFullYear()) };
}
