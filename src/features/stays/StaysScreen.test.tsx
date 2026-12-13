import { fireEvent, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { he } from "../../copy/he";
import { AREAS } from "../../data/research/stays";
import { SAMPLE_TRIP } from "../../data/sample/trip";
import { renderWithTrip } from "../../test/renderWithTrip";
import { StaysScreen } from "./StaysScreen";

const render = (ui: ReactElement) => renderWithTrip(ui, SAMPLE_TRIP);

describe("StaysScreen", () => {
  it("shows the area from the URL, falling back to the first", () => {
    const dolomites = AREAS[2];
    if (!dolomites) throw new Error("needs three areas");
    const { unmount } = render(<StaysScreen areaId={dolomites.id} onArea={() => {}} />);
    expect(screen.getAllByRole("article")).toHaveLength(dolomites.stays.length);
    unmount();
    render(<StaysScreen areaId="nope" onArea={() => {}} />);
    expect(screen.getByRole("table", { name: he.stays.quickLabel(AREAS[0]?.name ?? "") })).toBeInTheDocument();
  });

  it("marks one pick and an estimate, and switches area", () => {
    const onArea = vi.fn();
    render(<StaysScreen areaId="verona" onArea={onArea} />);
    expect(screen.getAllByText(he.stays.estimate).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "הדולומיטים" }));
    expect(onArea).toHaveBeenCalledWith("dolomites");
  });

  it("says the prices were checked for 2+2 only when the family is a different size", () => {
    const { unmount } = render(<StaysScreen areaId="verona" onArea={() => {}} />);
    expect(screen.queryByText(/המחירים כאן נבדקו/)).not.toBeInTheDocument();
    unmount();
    renderWithTrip(<StaysScreen areaId="verona" onArea={() => {}} />, SAMPLE_TRIP, { adults: 3, childAges: [6] });
    expect(
      screen.getByText(/המחירים כאן נבדקו ל־2 מבוגרים ו־2 ילדים. אתם 3 מבוגרים וילד\/ה אחד\/ת/),
    ).toBeInTheDocument();
  });
});
