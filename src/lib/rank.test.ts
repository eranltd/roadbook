import { describe, expect, it } from "vitest";
import { PLACES } from "../data/places";
import { familySources, filterPlaces, rankPlaces } from "./rank";

const kids = ["age5", "age2"];

describe("rankPlaces", () => {
  it("orders Verona by named families, then fit, then distance", () => {
    const ordered = rankPlaces(
      PLACES.filter((place) => place.areaId === "verona"),
      "verona",
      kids,
    ).map((place) => place.id);
    expect(ordered[0]).toBe("piazza-bra");
    expect(familySources(PLACES.find((place) => place.id === "piazza-bra")!).map((source) => source.name)).toEqual([
      "משפחת כהן",
      "משפחת לוי",
    ]);
    expect(ordered.indexOf("castelvecchio")).toBeLessThan(ordered.indexOf("verona-museum"));
    expect(ordered.indexOf("adige")).toBeLessThan(ordered.indexOf("giusti"));
    expect(ordered.indexOf("verona-museum")).toBeLessThan(ordered.indexOf("adige"));
  });

  it("does not let a looked-up place outrank a family source", () => {
    const riva = rankPlaces(
      PLACES.filter((place) => place.areaId === "riva"),
      "riva",
      kids,
    );
    expect(riva[0]?.id).toBe("lungolago");
    expect(riva[riva.length - 1]?.id).toBe("varone");
  });

  it("filters with AND, and keeps family text off the lookup places", () => {
    const stroller = filterPlaces(PLACES, ["stroller"]);
    expect(stroller.some((place) => place.id === "giusti")).toBe(false);
    expect(stroller.some((place) => place.id === "piazza-bra")).toBe(true);
    const giusti = PLACES.find((place) => place.id === "giusti");
    expect(familySources(giusti!).length).toBe(0);
    expect(giusti?.sources[0]?.kind).toBe("lookup");
  });
});
