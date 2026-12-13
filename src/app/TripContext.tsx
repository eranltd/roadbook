import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { buildItinerary, type Itinerary } from "../domain/itinerary";
import type { IsoDate, Trip } from "../domain/types";
import type { TripEntry } from "../data/trips/types";
import { readStart, writeStart } from "../lib/tripStart";

/** Who travels, as the family set it in the setup sheet. */
export type Party = { adults: number; childAges: number[] };

type TripState = {
  /** The open trip with its route, stays and maps. */
  entry: TripEntry;
  trip: Trip;
  itinerary: Itinerary;
  party: Party;
  /** Move the whole trip to a new first day, or back to the trip's own start with null. */
  setStart: (start: IsoDate | null) => void;
};

const TripContext = createContext<TripState | null>(null);

export function TripProvider({ entry, party, children }: { entry: TripEntry; party: Party; children: ReactNode }) {
  const { trip } = entry;
  const [shiftedStart, setShiftedStart] = useState(() => readStart(trip.id));
  const start = shiftedStart ?? trip.start;
  const itinerary = useMemo(() => buildItinerary(trip, start), [trip, start]);

  const value = useMemo<TripState>(
    () => ({
      entry,
      trip,
      itinerary,
      party,
      setStart: (next) => {
        const shift = next === trip.start ? null : next;
        setShiftedStart(shift);
        writeStart(trip.id, shift);
      },
    }),
    [entry, trip, itinerary, party],
  );

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export function useTrip(): TripState {
  const state = useContext(TripContext);
  if (!state) throw new Error("useTrip must be used inside <TripProvider>");
  return state;
}
