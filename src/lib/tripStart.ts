import { isIsoDate } from "../domain/calendar";
import type { IsoDate } from "../domain/types";

const keyFor = (tripId: string) => `rb-start:${tripId}`;

export function readStart(tripId: string): IsoDate | null {
  try {
    const stored = localStorage.getItem(keyFor(tripId));
    return stored && isIsoDate(stored) ? stored : null;
  } catch {
    return null; // storage blocked: the trip's own start applies
  }
}

export function writeStart(tripId: string, start: IsoDate | null): void {
  try {
    if (start) localStorage.setItem(keyFor(tripId), start);
    else localStorage.removeItem(keyFor(tripId));
  } catch {
    // storage blocked: the shift holds for this visit only
  }
}
