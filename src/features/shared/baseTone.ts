import type { Trip } from "../../domain/types";

/** Each base's colour, in route order (Verona rose, Garda teal, Dolomites green); a longer trip cycles them. */
export function baseTone(trip: Pick<Trip, "bases">, baseId: string): string {
  const index = Math.max(
    0,
    trip.bases.findIndex((base) => base.id === baseId),
  );
  return `var(--base-${(index % 3) + 1})`;
}
