import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { buildItinerary, type Itinerary } from "../domain/itinerary";
import type { IsoDate, Trip } from "../domain/types";
import { readStart, writeStart } from "../lib/tripStart";

type TripState = {
  trip: Trip;
  itinerary: Itinerary;
  /** Move the whole trip to a new first day, or back to the trip's own start with null. */
  setStart: (start: IsoDate | null) => void;
};

const TripContext = createContext<TripState | null>(null);

export function TripProvider({ trip, children }: { trip: Trip; children: ReactNode }) {
  const [shiftedStart, setShiftedStart] = useState(() => readStart(trip.id));
  const start = shiftedStart ?? trip.start;
  const itinerary = useMemo(() => buildItinerary(trip, start), [trip, start]);

  const value = useMemo<TripState>(
    () => ({
      trip,
      itinerary,
      setStart: (next) => {
        const shift = next === trip.start ? null : next;
        setShiftedStart(shift);
        writeStart(trip.id, shift);
      },
    }),
    [trip, itinerary],
  );

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export function useTrip(): TripState {
  const state = useContext(TripContext);
  if (!state) throw new Error("useTrip must be used inside <TripProvider>");
  return state;
}
