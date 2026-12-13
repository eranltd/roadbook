import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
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

/** Answers the page's geolocation request the way the test says. */
function geolocate(answer: { ok: [number, number] } | { fail: 1 | 2 } | "pending" | "none") {
  if (answer === "none") return vi.stubGlobal("navigator", {});
  vi.stubGlobal("navigator", {
    geolocation: {
      getCurrentPosition: (
        ok: (position: unknown) => void,
        fail: (error: { code: number; PERMISSION_DENIED: number }) => void,
      ) => {
        if (answer === "pending") return;
        if ("ok" in answer) ok({ coords: { latitude: answer.ok[0], longitude: answer.ok[1] } });
        else fail({ code: answer.fail, PERMISSION_DENIED: 1 });
      },
    },
  });
}
afterEach(() => vi.unstubAllGlobals());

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

  describe("distance from you", () => {
    const chips = () => screen.queryAllByText(/ממך|ממש לידך/);

    it("shows no distance while locating, when denied, and when unavailable", () => {
      for (const [answer, note] of [
        ["pending", he.places.location.loading],
        [{ fail: 1 }, he.places.location.denied],
        [{ fail: 2 }, he.places.location.unavailable],
        ["none", he.places.location.unavailable],
      ] as const) {
        geolocate(answer);
        const { unmount } = renderPlaces();
        expect(chips()).toHaveLength(0);
        expect(screen.queryByText(he.places.airDistance)).toBeNull();
        expect(screen.getByText(note, { exact: false })).toBeInTheDocument();
        unmount();
      }
    });

    it("measures from the real position: far away in kilometres with no travel time, nearby in metres with one", () => {
      // The default test place sits at 45, 10. Tel Aviv is about 2,500 km away.
      geolocate({ ok: [32.0853, 34.7818] });
      const far = renderPlaces();
      const [farChip] = chips();
      expect(farChip?.textContent).toMatch(/^[\d,]{5} ק״מ ממך$/);
      expect(screen.queryByText(/דק׳|שעה/)).toBeNull();
      far.unmount();

      geolocate({ ok: [45.0032, 10] }); // about 355 m north
      renderPlaces();
      expect(chips()[0]).toHaveTextContent(/^3[56]0 מ׳ ממך$/);
      expect(screen.getAllByText(/הליכה \(הערכה\)/).length).toBeGreaterThan(0);
    });

    it("orders by nearest to you, and asks again if the position was refused", async () => {
      const user = userEvent.setup();
      const near = makePlace({ id: "near", location: { lat: 45.5, lng: 10 } });
      const here = makePlace({
        id: "here",
        location: { lat: 46, lng: 10 },
        sources: [{ kind: "family", name: "x", quote: "y" }],
      });
      const ordered = makeTrip({ places: [here, near] });
      geolocate({ ok: [45.4, 10] });
      renderWithTrip(<PlacesScreen baseId="lake" onBase={() => undefined} />, ordered);
      expect(placeNames()).toEqual(["here", "near"]); // recommended: the family pick first
      await user.click(screen.getByRole("button", { name: he.places.sorts.closest }));
      expect(placeNames()).toEqual(["near", "here"]);
    });

    it("keeps the recommended order, says so, and retries when closest is tapped with no position", async () => {
      const user = userEvent.setup();
      const answers = vi.fn();
      vi.stubGlobal("navigator", {
        geolocation: {
          getCurrentPosition: (_ok: unknown, fail: (e: { code: number; PERMISSION_DENIED: number }) => void) => {
            answers();
            fail({ code: 1, PERMISSION_DENIED: 1 });
          },
        },
      });
      renderPlaces();
      expect(answers).toHaveBeenCalledTimes(1);
      await user.click(screen.getByRole("button", { name: he.places.sorts.closest }));
      expect(answers).toHaveBeenCalledTimes(2);
      expect(placeNames()).toEqual(["family-pick", "lookup-only"]);
      expect(screen.getByText(he.places.location.closestNeeds)).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: he.places.location.retry }));
      expect(answers).toHaveBeenCalledTimes(3);
    });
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
