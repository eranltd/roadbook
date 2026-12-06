import { addDays, monthDayOf, toIsoDate } from "./calendar";
import type { CountryCode, IsoDate, MonthDay } from "./types";

export type HolidayId =
  | "newYear"
  | "epiphany"
  | "easterMonday"
  | "liberation"
  | "labour"
  | "republic"
  | "ferragosto"
  | "allSaints"
  | "immaculate"
  | "christmas"
  | "stStephen";

/** Italy's national public holidays with a fixed date. Regional patron days are not included. */
const ITALY_FIXED: Record<MonthDay, HolidayId> = {
  "01-01": "newYear",
  "01-06": "epiphany",
  "04-25": "liberation",
  "05-01": "labour",
  "06-02": "republic",
  "08-15": "ferragosto",
  "11-01": "allSaints",
  "12-08": "immaculate",
  "12-25": "christmas",
  "12-26": "stStephen",
};

/** Western Easter Sunday (anonymous Gregorian algorithm). */
export function easterSunday(year: number): IsoDate {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return toIsoDate(new Date(year, month - 1, day));
}

export function publicHoliday(iso: IsoDate, country: CountryCode): HolidayId | null {
  switch (country) {
    case "IT": {
      const fixed = ITALY_FIXED[monthDayOf(iso)];
      if (fixed) return fixed;
      const year = Number(iso.slice(0, 4));
      return iso === addDays(easterSunday(year), 1) ? "easterMonday" : null;
    }
    case "AT-HU":
      // No sourced calendar yet: say nothing rather than guess.
      return null;
  }
}
