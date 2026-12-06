import { AUSTRIA } from "./austria";
import { DOLOMITES } from "./dolomites";
import type { TripEntry } from "./types";

/** Every trip the app can open, in the order the picker shows them. */
export const TRIPS: readonly TripEntry[] = [AUSTRIA, DOLOMITES];
export const TRIP_SLUGS = TRIPS.map((entry) => entry.slug);

export const findTrip = (slug: string | null): TripEntry | undefined => TRIPS.find((entry) => entry.slug === slug);
