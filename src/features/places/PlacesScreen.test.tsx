import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { he } from "../../copy/he";
import { makePlace, makeTrip } from "../../domain/test/makeTrip";
import { renderWithTrip } from "../../test/renderWithTrip";
import { PlacesScreen } from "./PlacesScreen";

const trip = makeTrip({
  places: [
    makePlace({ id: "lookup-only", stroller: "partial", sources: [] }),
    makePlace({
      id: "family-pick",
      sources: [{ kind: "family", name: "משפחת כהן", quote: "מושלם לעגלה" }],
      opening: { kind: "public" },
    }),
  ],
});

const renderPlaces = () => renderWithTrip(<PlacesScreen baseId="lake" onBase={() => undefined} />, trip);
const placeNames = () => screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent);

describe("PlacesScreen", () => {
  it("lists family recommendations first and says who recommended", () => {
    renderPlaces();
    expect(placeNames()).toEqual(["family-pick", "lookup-only"]);
    expect(screen.getByText(he.places.recommendedBy("משפחת כהן"))).toBeInTheDocument();
  });

  it("says when opening hours were never checked, and stays quiet for public spaces", () => {
    renderPlaces();
    const [familyPick, lookupOnly] = screen.getAllByRole("article");
    expect(within(lookupOnly!).getByText(he.places.openingUnchecked, { exact: false })).toBeInTheDocument();
    expect(within(familyPick!).queryByText(he.places.openingUnchecked, { exact: false })).toBeNull();
  });

  it("keeps only full stroller access under the stroller filter, and says when nothing is left", async () => {
    const user = userEvent.setup();
    renderPlaces();

    const stroller = screen.getByRole("button", { name: he.places.filters.stroller });
    await user.click(stroller);
    expect(stroller).toHaveAttribute("aria-pressed", "true");
    expect(placeNames()).toEqual(["family-pick"]);

    await user.click(screen.getByRole("button", { name: he.places.filters.playground }));
    expect(screen.getByText(he.places.empty)).toBeInTheDocument();
  });

  it("drops the for-the-kids sort when no children travel", () => {
    renderWithTrip(
      <PlacesScreen baseId="lake" onBase={() => undefined} />,
      { ...trip, children: [] },
      { adults: 2, childAges: [] },
    );
    const sorts = screen.getByRole("group", { name: he.places.sort });
    expect(within(sorts).queryByRole("button", { name: he.places.sorts.kids })).not.toBeInTheDocument();
    expect(within(sorts).getByRole("button", { name: he.places.sorts.recommended })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
