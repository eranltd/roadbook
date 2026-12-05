import { addDays, weekdayOf } from "./calendar";
import { shopClosure, type Closure } from "./closures";
import type { Base, DayPlan, IsoDate, Trip, Weekday } from "./types";

export type DatedDay = DayPlan & {
  index: number;
  date: IsoDate;
  weekday: Weekday;
  base: Base;
  closure: Closure | null;
};

export type Itinerary = {
  start: IsoDate;
  end: IsoDate;
  days: DatedDay[];
};

/** Lays the trip's day plans on the calendar from a start date. */
export function buildItinerary(trip: Trip, start: IsoDate): Itinerary {
  const basesById = new Map(trip.bases.map((base) => [base.id, base]));
  const days = trip.days.map((plan, index): DatedDay => {
    const base = basesById.get(plan.baseId);
    if (!base) throw new Error(`Day ${index} points at unknown base "${plan.baseId}"`);
    const date = addDays(start, index);
    return { ...plan, index, date, weekday: weekdayOf(date), base, closure: shopClosure(date, trip.country) };
  });
  return { start, end: addDays(start, Math.max(0, days.length - 1)), days };
}

/** Days whose plan needs open shops but land on a closure. */
export function shoppingDaysClosed(itinerary: Itinerary): DatedDay[] {
  return itinerary.days.filter((day) => day.needsShops && day.closure);
}

export function clampDayIndex(index: number, itinerary: Itinerary): number {
  const last = itinerary.days.length - 1;
  return Math.min(Math.max(0, Math.trunc(index)), Math.max(0, last));
}
