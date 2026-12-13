import { useState } from "react";
import { matchesQuery } from "../../domain/search";
import { useTrip } from "../../app/TripContext";
import { he } from "../../copy/he";
import { useUserLocation } from "../../lib/useUserLocation";
import {
  filterPlaces,
  matchesFilter,
  PLACE_FILTERS,
  sortPlaces,
  type PlaceFilter,
  type PlaceSort,
} from "../../domain/places";
import type { Base, Place } from "../../domain/types";
import type { CSSProperties } from "react";
import { basePhoto } from "../../data/photos";
import { Chip } from "../../ui/Chip";
import { Container } from "../../ui/Container";
import { BadgeCheck, CircleQuestionMark, HandHeart, Search, X } from "../../ui/icons";
import { PhotoImage } from "../../ui/PhotoImage";
import { baseTone } from "../shared/baseTone";
import { SectionTitle } from "../../ui/SectionTitle";
import { Segmented } from "../../ui/Segmented";
import { FilterBar } from "./FilterBar";
import { LocationNote } from "./LocationNote";
import { PlaceCard } from "./PlaceCard";

/** Everything a search may match: names in both scripts, the town, the type, and the facts the chips filter on. */
function searchFields(place: Place, base: Base): string[] {
  return [
    place.name,
    place.local,
    base.name,
    base.local,
    he.places.setting[place.setting],
    ...PLACE_FILTERS.filter((filter) => matchesFilter(place, filter)).map((filter) => he.places.filters[filter]),
  ];
}

const SORTS: readonly PlaceSort[] = ["recommended", "closest", "kids"];
const SORTS_NO_KIDS: readonly PlaceSort[] = ["recommended", "closest"];

type PlacesScreenProps = {
  /** From the URL; an unknown id falls back to the first base. */
  baseId: string | null;
  onBase: (baseId: string) => void;
};

export function PlacesScreen({ baseId, onBase }: PlacesScreenProps) {
  const { trip, itinerary } = useTrip();
  const [active, setActive] = useState<PlaceFilter[]>([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<PlaceSort>("recommended");
  const location = useUserLocation();
  const base = trip.bases.find((item) => item.id === baseId) ?? trip.bases[0];
  if (!base) return null; // a trip with no bases; validateTrip reports it

  const childIds = trip.children.map((child) => child.id);
  // With no children travelling, "for the kids" has nothing to sort by.
  const sorts = childIds.length ? SORTS : SORTS_NO_KIDS;
  const activeSort: PlaceSort = sorts.includes(sort) ? sort : "recommended";
  const inBase = trip.places.filter((place) => place.baseId === base.id);
  const shown = sortPlaces(
    filterPlaces(inBase, active).filter((place) => matchesQuery(query, searchFields(place, base))),
    activeSort,
    base.location,
    childIds,
    location.position,
  );
  const narrowed = query.trim() !== "" || active.length > 0;

  const photo = basePhoto(base.id);
  const tone = { "--tone": baseTone(trip, base.id) } as CSSProperties;

  const toggle = (filter: PlaceFilter) =>
    setActive((current) =>
      current.includes(filter) ? current.filter((item) => item !== filter) : [...current, filter],
    );

  return (
    <Container className="pt-6">
      <SectionTitle as="h1" title={he.places.title} size="lg" sub={he.places.sub} />

      <div className="mt-4">
        <Segmented
          label={he.places.area}
          value={base.id}
          onChange={onBase}
          options={trip.bases.map((item) => ({ value: item.id, label: item.shortLabel }))}
        />
      </div>

      {photo && (
        <PhotoImage
          key={base.id}
          photo={photo}
          width={1080}
          height={608}
          eager
          className="screen-enter mt-4 aspect-[3/1] w-full rounded-card"
        />
      )}

      <div className="sticky top-[calc(3.75rem+env(safe-area-inset-top))] z-10 -mx-4 mt-4 bg-bg/95 px-4 py-2 backdrop-blur-sm">
        <label className="relative block">
          <span className="sr-only">{he.places.search}</span>
          <Search
            className="pointer-events-none absolute start-3.5 top-1/2 size-4.5 -translate-y-1/2 text-ink-3"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={he.places.searchPlaceholder}
            enterKeyHint="search"
            autoComplete="off"
            className="min-h-12 w-full rounded-chip border border-line-2 bg-surface ps-11 pe-12 text-control text-ink placeholder:text-ink-3 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={he.places.clear}
              className="absolute end-1 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-ink-2"
            >
              <X className="size-4.5" aria-hidden="true" />
            </button>
          )}
        </label>
      </div>

      <FilterBar active={active} onToggle={toggle} />

      <div className="mt-3">
        <Segmented
          label={he.places.sort}
          value={activeSort}
          onChange={(next) => {
            setSort(next);
            // "Closest" needs a real fix: ask again if there is none and nothing is on its way.
            if (next === "closest" && !location.position && location.status !== "loading") location.refresh();
          }}
          options={sorts.map((value) => ({ value, label: he.places.sorts[value] }))}
        />
      </div>

      <LocationNote location={location} sortedByClosest={sort === "closest"} />

      <ul className="mt-3 flex flex-wrap gap-2" aria-label={he.places.sourceKindsLabel}>
        <li>
          <Chip tone="people">
            <HandHeart className="size-3.5" aria-hidden="true" />
            {he.places.sourceKinds.family}
          </Chip>
        </li>
        <li>
          <Chip>
            <BadgeCheck className="size-3.5" aria-hidden="true" />
            {he.places.sourceKinds.lookup}
          </Chip>
        </li>
        <li>
          <Chip tone="ghost">
            <CircleQuestionMark className="size-3.5" aria-hidden="true" />
            {he.places.sourceKinds.unverified}
          </Chip>
        </li>
      </ul>

      <h2 className="headline mt-8 flex items-center gap-2 text-lead" style={tone}>
        <span aria-hidden="true" className="size-2.5 rounded-full bg-[var(--tone)]" />
        {he.places.count(shown.length, base.name)}
      </h2>
      <p className="sr-only" role="status">
        {narrowed ? he.places.results(shown.length) : ""}
      </p>

      {shown.length === 0 ? (
        <div className="mt-3 rounded-card border-2 border-dashed border-line-2 px-4 py-8 text-center text-body text-ink-2">
          <p>
            {inBase.length === 0
              ? he.places.noneYet(base.name)
              : query.trim()
                ? he.places.noResults(query.trim())
                : he.places.empty}
          </p>
          {inBase.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActive([]);
              }}
              className="press mt-4 min-h-11 rounded-chip border border-line-3 px-4 text-small font-medium text-brand"
            >
              {he.places.clearAll}
            </button>
          )}
        </div>
      ) : (
        <ol key={`${base.id}:${active.join(",")}:${activeSort}`} className="mt-3 grid gap-3 lg:grid-cols-2">
          {shown.map((place, index) => (
            <li key={place.id} className="rise" style={{ "--i": index } as CSSProperties}>
              <PlaceCard
                place={place}
                user={location.position}
                kids={trip.children}
                asOf={itinerary.start}
                tone={baseTone(trip, base.id)}
              />
            </li>
          ))}
        </ol>
      )}
    </Container>
  );
}
