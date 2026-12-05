import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { he } from "../../copy/he";
import { makeDay, makeTrip } from "../../domain/test/makeTrip";
import { renderWithTrip } from "../../test/renderWithTrip";
import { DatesPanel } from "./DatesPanel";

// Day 2 needs open shops. From Saturday 2027-08-14 it is a Monday; from Friday the 13th it is Sunday the 15th.
const trip = makeTrip({ days: [makeDay(), makeDay(), makeDay({ needsShops: true })] });
const sundayWarning = he.shopping.closedOnShoppingDay("15.8");

describe("DatesPanel", () => {
  it("warns once the shopping day moves onto a closure, and the reset clears it", async () => {
    renderWithTrip(<DatesPanel />, trip);
    expect(screen.queryByText(sundayWarning)).toBeNull();

    fireEvent.change(screen.getByLabelText(he.more.dates.start), { target: { value: "2027-08-13" } });
    expect(screen.getByText(sundayWarning)).toBeInTheDocument();

    await userEvent.setup().click(screen.getByRole("button", { name: he.more.dates.reset }));
    expect(screen.queryByText(sundayWarning)).toBeNull();
    expect(screen.getByLabelText(he.more.dates.start)).toHaveValue("2027-08-14");
  });

  it("ignores a cleared date field instead of breaking the trip", () => {
    renderWithTrip(<DatesPanel />, trip);
    fireEvent.change(screen.getByLabelText(he.more.dates.start), { target: { value: "" } });
    expect(screen.getByLabelText(he.more.dates.start)).toHaveValue("2027-08-14");
  });
});
