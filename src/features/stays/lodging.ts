import type { Area, StayOption } from "../../data/research/stays";
import { addDays } from "../../domain/calendar";
import type { IsoDate } from "../../domain/types";

/** Where one area's nights fall on the calendar: check in, check out, and the nights between. */
export type AreaStay = { area: Area; checkIn: IsoDate; checkOut: IsoDate };

/** Lays the areas' nights end to end from the first day. Night 1 is the night of the first day. */
export function areaStays(areas: readonly Area[], start: IsoDate): AreaStay[] {
  let offset = 0;
  return areas.map((area) => {
    const stay = { area, checkIn: addDays(start, offset), checkOut: addDays(start, offset + area.nights) };
    offset += area.nights;
    return stay;
  });
}

/** The choice in an area: the stay marked as the pick. */
export function pickOf(area: Area): StayOption | undefined {
  return area.stays.find((stay) => stay.pick);
}

export type Night = {
  area: Area;
  /** This night's place within its area (1-based) and within its leg, when the area is part of one. */
  inArea: number;
  inLeg: number | null;
};

/** Where the night after day `dayIndex` is slept, or null on the last day, which sleeps nowhere. */
export function nightOfDay(areas: readonly Area[], dayIndex: number): Night | null {
  let before = 0;
  for (const area of areas) {
    if (dayIndex < before + area.nights) {
      const inArea = dayIndex - before + 1;
      return { area, inArea, inLeg: area.leg ? area.leg.fromNight + inArea - 1 : null };
    }
    before += area.nights;
  }
  return null;
}
