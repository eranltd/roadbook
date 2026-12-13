import type { DatedDay } from "./itinerary";
import type { ChildFit, Drive, Nap, Place, PlanStop, Trip } from "./types";

/** Where a place sits in the day: the plan itself, the fallback, or the rainy-day plan. */
export type StopRole = "main" | "alt" | "rain";

/** One fit note and the children it was written for, merged when the note is the same. */
export type KidNote = { childIds: string[]; note: string };

export type About = { text: string; sources: { name: string; url: string; checkedAt: string }[] };

export type Attraction = {
  place: Place;
  role: StopRole;
  /** Unset when no reliable page describes the place: the chapter says so. */
  about?: About;
  /** From the place's own fit notes only: what suits each child, and what to watch for. */
  love: KidNote[];
  careful: KidNote[];
  /** What the family's (or the sample's) own notes say about it. */
  notes: string[];
};

export type TimelineEntry =
  | { slot: "morning"; stop: PlanStop; drive: Drive; breakfast: string }
  | { slot: "nap"; naps: Nap[] }
  | { slot: "noon"; lunch: string }
  | { slot: "evening"; dinner: string };

export type Chapter = {
  index: number;
  /** Counted from 1, as read. */
  number: number;
  day: DatedDay;
  title: string;
  /** The plan's own one-line detail; null when the plan gives none. */
  summary: string | null;
  timeline: TimelineEntry[];
  attractions: Attraction[];
};

function kidNotes(fits: ChildFit[]): KidNote[] {
  const byNote = new Map<string, string[]>();
  for (const fit of fits) byNote.set(fit.note, [...(byNote.get(fit.note) ?? []), fit.childId]);
  return [...byNote].map(([note, childIds]) => ({ note, childIds }));
}

function attraction(place: Place, role: StopRole, about: About | undefined): Attraction {
  return {
    place,
    role,
    ...(about ? { about } : {}),
    love: kidNotes(place.fit.filter((fit) => fit.level === "fits")),
    careful: kidNotes(place.fit.filter((fit) => fit.level !== "fits")),
    notes: place.sources.flatMap((source) =>
      source.kind === "family" ? [source.quote] : source.kind === "unverified" ? [source.note] : [],
    ),
  };
}

/**
 * Each day as a chapter: its title and line from the plan, a short timeline (morning with the drive, naps, lunch,
 * dinner), and the places its stops name, in plan order, each once per chapter. Descriptions come only from
 * `about`; nothing is filled in when it has none.
 */
export function buildChapters(trip: Trip, days: DatedDay[], about: Readonly<Record<string, About>>): Chapter[] {
  const places = new Map(trip.places.map((place) => [place.id, place]));
  return days.map((day) => {
    const seen = new Set<string>();
    const attractions: Attraction[] = [];
    for (const role of ["main", "alt", "rain"] as const) {
      for (const id of day[role].placeIds ?? []) {
        const place = places.get(id);
        if (!place || seen.has(id)) continue;
        seen.add(id);
        attractions.push(attraction(place, role, about[id]));
      }
    }
    const timeline: TimelineEntry[] = [
      { slot: "morning", stop: day.main, drive: day.drive, breakfast: day.meals.breakfast },
      ...(day.naps.length ? [{ slot: "nap", naps: day.naps } as const] : []),
      { slot: "noon", lunch: day.meals.lunch },
      { slot: "evening", dinner: day.meals.dinner },
    ];
    return {
      index: day.index,
      number: day.index + 1,
      day,
      title: day.main.title,
      summary: day.main.detail.trim() || null,
      timeline,
      attractions,
    };
  });
}
