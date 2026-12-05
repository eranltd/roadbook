import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { TripProvider } from "../app/TripContext";
import type { Trip } from "../domain/types";

export function renderWithTrip(ui: ReactElement, trip: Trip) {
  return render(<TripProvider trip={trip}>{ui}</TripProvider>);
}
