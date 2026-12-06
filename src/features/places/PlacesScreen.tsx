import { useState } from "react";
import { useTrip } from "../../app/TripContext";
import { he } from "../../copy/he";
import { filterPlaces, rankPlaces, type PlaceFilter } from "../../domain/places";
import type { CSSProperties } from "react";
import { basePhoto } from "../../data/photos";
import { Chip } from "../../ui/Chip";
import { Container } from "../../ui/Container";
import { BadgeCheck, CircleQuestionMark, HandHeart } from "../../ui/icons";
import { PhotoImage } from "../../ui/PhotoImage";
import { baseTone } from "../shared/baseTone";
import { SectionTitle } from "../../ui/SectionTitle";
import { Segmented } from "../../ui/Segmented";
import { FilterBar } from "./FilterBar";
import { PlaceCard } from "./PlaceCard";

type PlacesScreenProps = {
  /** From the URL; an unknown id falls back to the first base. */
  baseId: string | null;
  onBase: (baseId: string) => void;
};

export function PlacesScreen({ baseId, onBase }: PlacesScreenProps) {
  const { trip, itinerary } = useTrip();
  const [active, setActive] = useState<PlaceFilter[]>([]);
  const base = trip.bases.find((item) => item.id === baseId) ?? trip.bases[0];
  if (!base) return null; // a trip with no bases; validateTrip reports it

  const childIds = trip.children.map((child) => child.id);
  const inBase = trip.places.filter((place) => place.baseId === base.id);
  const shown = rankPlaces(filterPlaces(inBase, active), base.location, childIds);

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

      <FilterBar active={active} onToggle={toggle} />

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

      {shown.length === 0 ? (
        <p className="mt-3 rounded-card border-2 border-dashed border-line-2 px-4 py-8 text-center text-body text-ink-2">
          {he.places.empty}
        </p>
      ) : (
        <ol key={`${base.id}:${active.join(",")}`} className="mt-3 grid gap-3">
          {shown.map((place, index) => (
            <li key={place.id} className="rise" style={{ "--i": index } as CSSProperties}>
              <PlaceCard
                place={place}
                base={base}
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
