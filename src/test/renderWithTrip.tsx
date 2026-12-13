import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { TripProvider, type Party } from "../app/TripContext";
import { DOLOMITES } from "../data/trips/dolomites";
import type { Trip } from "../domain/types";

/** Renders inside a trip: the given trip with the Dolomites route, stays and maps around it, for a party of 2+2. */
export function renderWithTrip(ui: ReactElement, trip: Trip, party: Party = { adults: 2, childAges: [5, 2] }) {
  return render(
    <TripProvider entry={{ ...DOLOMITES, trip }} party={party}>
      {ui}
    </TripProvider>,
  );
}
