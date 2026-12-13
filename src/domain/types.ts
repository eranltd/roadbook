/**
 * The trip model. Everything a screen shows comes from a `Trip`; fixtures and,
 * later, family-shared trips conform to these types. IDs are plain strings
 * because they come from data at runtime; `validateTrip` checks that every
 * reference points at something that exists.
 */

/** A calendar day, `YYYY-MM-DD`, with no time and no time zone. */
export type IsoDate = string;

/** A yearly date, `MM-DD`, for fixed holidays and closures. */
export type MonthDay = string;

/** 0 is Sunday, matching `Date#getDay`. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** 24-hour local time, `HH:MM`. */
export type ClockTime = string;

export type LatLng = { lat: number; lng: number };

/** "AT-HU" is a trip across Austria and Hungary; no holiday calendar is loaded for it yet. */
export type CountryCode = "IT" | "AT-HU";

export type Child = {
  id: string;
  /** "any" when the family gave only an age: labelled "ילד/ה בן/בת 5". */
  gender: "girl" | "boy" | "any";
  birthDate: IsoDate;
};

export type Base = {
  id: string;
  name: string;
  /** The local spelling, shown under the Hebrew name. */
  local: string;
  /** Short label for tight controls such as the area picker. */
  shortLabel: string;
  role: string;
  location: LatLng;
};

/** `placeIds` names the trip's places this stop visits, so a chapter can tell about them. */
export type PlanStop = { title: string; detail: string; placeIds?: string[] };

export type Nap = {
  childId: string;
  window?: { from: ClockTime; to: ClockTime };
  note?: string;
};

export type Drive =
  | { kind: "walk" }
  | { kind: "local"; minutes: number }
  /** The day itself is the drive, e.g. between bases or to the airport. */
  | { kind: "transfer"; minutes: number; route: string }
  /** No source gives the time; shown as unknown, never guessed. */
  | { kind: "unlisted" };

export type Meals = { breakfast: string; lunch: string; dinner: string };

export type DayPlan = {
  baseId: string;
  main: PlanStop;
  alt: PlanStop;
  rain: PlanStop;
  naps: Nap[];
  meals: Meals;
  drive: Drive;
  /** The plan depends on shops being open (stocking up before a move). */
  needsShops?: true;
};

/** How well a place suits one child. */
export type FitLevel = "fits" | "caveat" | "noFit";

export type ChildFit = { childId: string; level: FitLevel; note: string };

export type FamilySource = { kind: "family"; name: string; quote: string };

/** A page someone opened and read, with where and when. */
export type LookupSource = { kind: "lookup"; title: string; url: string; checkedAt: IsoDate; note: string };

export type UnverifiedNote = { kind: "unverified"; note: string };

export type Source = FamilySource | LookupSource | UnverifiedNote;

/**
 * When a place is open. Leave it unset when no source says: an unknown is
 * shown as unknown, never guessed.
 */
export type Opening =
  /** A square, promenade or meadow: no gate and no hours. */
  | { kind: "public" }
  /** Read from the lookup source with this URL, which must be in the place's sources. */
  | { kind: "listed"; closedWeekdays: Weekday[]; closedDates: MonthDay[]; sourceUrl: string };

/** "unknown" when no source says: shown as unknown, and never passes the stroller filter. */
export type StrollerAccess = "yes" | "partial" | "no" | "unknown";

export type Amenities = {
  playground: boolean;
  toilets: boolean;
  changingTable: boolean;
  parking: boolean;
  food: boolean;
};

export type Place = {
  id: string;
  baseId: string;
  name: string;
  local: string;
  location: LatLng;
  /** Unset when no source gives one. */
  minAge?: number;
  stroller: StrollerAccess;
  /** "unknown" passes neither the indoor nor the outdoor filter. */
  setting: "indoor" | "outdoor" | "both" | "unknown";
  napNote?: string;
  fit: ChildFit[];
  sources: Source[];
  amenities: Amenities;
  opening?: Opening;
};

export type Trip = {
  id: string;
  /** Set on fictional data, which is labeled as a sample wherever it shows. `note` says what it is. */
  sample?: { note: string };
  title: string;
  country: CountryCode;
  start: IsoDate;
  bases: Base[];
  children: Child[];
  /** One plan per calendar day, in order. The trip is as long as this list. */
  days: DayPlan[];
  places: Place[];
};
