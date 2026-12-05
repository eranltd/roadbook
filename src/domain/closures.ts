import { weekdayOf } from "./calendar";
import { publicHoliday, type HolidayId } from "./holidays";
import type { CountryCode, IsoDate } from "./types";

/** Why most shops and supermarkets are shut on a day. */
export type Closure = { kind: "holiday"; holiday: HolidayId } | { kind: "sunday" };

export function shopClosure(iso: IsoDate, country: CountryCode): Closure | null {
  const holiday = publicHoliday(iso, country);
  if (holiday) return { kind: "holiday", holiday };
  return weekdayOf(iso) === 0 ? { kind: "sunday" } : null;
}
