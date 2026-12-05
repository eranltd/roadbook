import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { he } from "../../copy/he";
import { makeDay, makeTrip } from "../../domain/test/makeTrip";
import { renderWithTrip } from "../../test/renderWithTrip";
import { DayScreen } from "./DayScreen";

const trip = makeTrip({
  days: [
    makeDay({ main: { title: "arrival", detail: "" } }),
    makeDay({ main: { title: "ferragosto day", detail: "" } }),
  ],
});

describe("DayScreen", () => {
  it("names the holiday when shops are shut that day", () => {
    renderWithTrip(<DayScreen day={1} />, trip);
    expect(screen.getByRole("heading", { level: 2, name: "ferragosto day" })).toBeInTheDocument();
    expect(screen.getByText(he.shopping.holiday(he.holidays.ferragosto))).toBeInTheDocument();
  });

  it("shows no closure on an ordinary Saturday", () => {
    renderWithTrip(<DayScreen day={0} />, trip);
    expect(screen.queryByText(he.shopping.sunday)).toBeNull();
    expect(screen.queryByText(he.shopping.holiday(he.holidays.ferragosto))).toBeNull();
  });

  it("falls back to the last day for an index past the end", () => {
    renderWithTrip(<DayScreen day={99} />, trip);
    expect(screen.getByRole("heading", { level: 2, name: "ferragosto day" })).toBeInTheDocument();
  });
});
