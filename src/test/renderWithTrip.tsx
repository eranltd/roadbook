import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { TripProvider } from "../app/TripContext";
import { DOLOMITES } from "../data/trips/dolomites";
import type { Trip } from "../domain/types";

/** Renders inside a trip: the given trip with the Dolomites route, stays and maps around it. */
export function renderWithTrip(ui: ReactElement, trip: Trip) {
  return render(<TripProvider entry={{ ...DOLOMITES, trip }}>{ui}</TripProvider>);
}
