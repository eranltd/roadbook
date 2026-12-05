import type { IsoDate, MonthDay, Weekday } from "./types";

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** A local calendar day for a valid `YYYY-MM-DD`, or null. Never UTC midnight, so the weekday cannot slip. */
function parseLocal(iso: string): Date | null {
  const match = ISO_DATE.exec(iso);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);
  const roundTrips = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return roundTrips ? date : null;
}

export function isIsoDate(value: string): value is IsoDate {
  return parseLocal(value) !== null;
}

export function toLocalDate(iso: IsoDate): Date {
  const date = parseLocal(iso);
  if (!date) throw new RangeError(`Not a calendar date: ${iso}`);
  return date;
}

export function toIsoDate(date: Date): IsoDate {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function addDays(iso: IsoDate, days: number): IsoDate {
  const date = toLocalDate(iso);
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
}

export function weekdayOf(iso: IsoDate): Weekday {
  // getDay() is 0–6 by definition.
  return toLocalDate(iso).getDay() as Weekday;
}

export function monthDayOf(iso: IsoDate): MonthDay {
  return iso.slice(5);
}

/** Whole years between a birth date and a day. */
export function ageOn(birthDate: IsoDate, iso: IsoDate): number {
  const birth = toLocalDate(birthDate);
  const day = toLocalDate(iso);
  const birthdayPassed =
    day.getMonth() > birth.getMonth() || (day.getMonth() === birth.getMonth() && day.getDate() >= birth.getDate());
  return day.getFullYear() - birth.getFullYear() - (birthdayPassed ? 0 : 1);
}
