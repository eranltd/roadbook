import { ageOn } from "../../domain/calendar";
import type { Child, ChildFit, IsoDate, Trip } from "../../domain/types";

/**
 * The trip as this family travels: their children by age (no names), with each place's fit taken from the
 * trip's own child nearest in age, and naps following the same match. Ages count on the trip's start.
 */
export function personalize(trip: Trip, childAges: readonly number[], start: IsoDate): Trip {
  const year = Number(start.slice(0, 4));
  const children: Child[] = childAges.map((age, index) => ({
    id: `child-${index + 1}`,
    gender: "any",
    birthDate: `${year - age}-01-01`,
  }));
  const fixtureAge = new Map(trip.children.map((child) => [child.id, ageOn(child.birthDate, start)]));
  const nearestFixture = (age: number) =>
    [...fixtureAge.entries()].sort((a, b) => Math.abs(a[1] - age) - Math.abs(b[1] - age))[0]?.[0];
  const nearestChild = (age: number) =>
    children
      .map((child, index) => ({ child, gap: Math.abs((childAges[index] ?? 0) - age) }))
      .sort((a, b) => a.gap - b.gap)[0]?.child.id;

  return {
    ...trip,
    children,
    places: trip.places.map((place) => ({
      ...place,
      fit: children.flatMap((child, index): ChildFit[] => {
        const from = place.fit.find((fit) => fit.childId === nearestFixture(childAges[index] ?? 0));
        return from ? [{ ...from, childId: child.id }] : [];
      }),
    })),
    days: trip.days.map((day) => {
      const seen = new Set<string>();
      return {
        ...day,
        naps: day.naps.flatMap((nap) => {
          const id = nearestChild(fixtureAge.get(nap.childId) ?? 0);
          if (!id || seen.has(id)) return [];
          seen.add(id);
          return [{ ...nap, childId: id }];
        }),
      };
    }),
  };
}
