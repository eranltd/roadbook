import { isIsoDate } from "./calendar";
import type { Trip } from "./types";

/** Broken references and impossible values in a trip. Empty when the trip is sound. */
export function validateTrip(trip: Trip): string[] {
  const problems: string[] = [];
  const baseIds = new Set(trip.bases.map((base) => base.id));
  const childIds = new Set(trip.children.map((child) => child.id));
  const report = (where: string, problem: string) => problems.push(`${where}: ${problem}`);

  if (!isIsoDate(trip.start)) report("trip", `start "${trip.start}" is not a date`);
  if (trip.days.length === 0) report("trip", "has no days");
  for (const child of trip.children) {
    if (!isIsoDate(child.birthDate)) report(`child ${child.id}`, `birth date "${child.birthDate}" is not a date`);
  }

  const knownPlaces = new Set(trip.places.map((place) => place.id));
  trip.days.forEach((day, index) => {
    const where = `day ${index}`;
    for (const stop of [day.main, day.alt, day.rain]) {
      for (const id of stop.placeIds ?? [])
        if (!knownPlaces.has(id)) report(where, `stop "${stop.title}" names unknown place "${id}"`);
    }
    if (!baseIds.has(day.baseId)) report(where, `unknown base "${day.baseId}"`);
    for (const nap of day.naps) {
      if (!childIds.has(nap.childId)) report(where, `nap for unknown child "${nap.childId}"`);
      if (!nap.window && !nap.note) report(where, `nap for "${nap.childId}" has neither a window nor a note`);
    }
  });

  for (const place of trip.places) {
    const where = `place ${place.id}`;
    if (!baseIds.has(place.baseId)) report(where, `unknown base "${place.baseId}"`);
    for (const fit of place.fit) {
      if (!childIds.has(fit.childId)) report(where, `fit for unknown child "${fit.childId}"`);
    }
    for (const source of place.sources) {
      if (source.kind === "lookup" && !isIsoDate(source.checkedAt))
        report(where, `lookup "${source.url}" has no check date`);
    }
    if (place.opening?.kind === "listed") {
      const { sourceUrl } = place.opening;
      const cited = place.sources.some((source) => source.kind === "lookup" && source.url === sourceUrl);
      if (!cited) report(where, `opening cites "${sourceUrl}", which is not among its sources`);
    }
  }

  const placeIds = trip.places.map((place) => place.id);
  const duplicate = placeIds.find((id, index) => placeIds.indexOf(id) !== index);
  if (duplicate) report("trip", `place id "${duplicate}" is used twice`);

  return problems;
}
