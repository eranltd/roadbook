import { useState } from "react";
import { useTrip } from "../../app/TripContext";
import { filterPlaces, rankPlaces, type PlaceFilter } from "../../domain/places";
import { Chip } from "../../ui/Chip";
import { Container } from "../../ui/Container";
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

  const toggle = (filter: PlaceFilter) =>
    setActive((current) =>
      current.includes(filter) ? current.filter((item) => item !== filter) : [...current, filter],
    );

  return (
    <Container className="pt-6">
      <SectionTitle
        as="h1"
        eyebrow="הבנק"
        title="בנק המקומות"
        size="lg"
        sub="קודם אזור. בתוכו: מי המליץ, אחר כך ההתאמה, אחר כך המרחק."
      />

      <div className="mt-4">
        <Segmented
          label="אזור"
          value={base.id}
          onChange={onBase}
          options={trip.bases.map((item) => ({ value: item.id, label: item.shortLabel }))}
        />
      </div>

      <FilterBar active={active} onToggle={toggle} />

      <ul className="mt-3 flex flex-wrap gap-2" aria-label="סוגי מקור">
        <li>
          <Chip tone="people">ממשפחה</Chip>
        </li>
        <li>
          <Chip>נבדק</Chip>
        </li>
        <li>
          <Chip tone="ghost">לא אומת</Chip>
        </li>
      </ul>

      <h2 className="section-label mt-5">
        {shown.length === 1 ? "מקום אחד" : `${shown.length} מקומות`} ב{base.name}
      </h2>

      {shown.length === 0 ? (
        <p className="tile mt-2 border-dashed px-4 py-8 text-center text-body text-ink-2">
          אין מקום שעומד בכל הסינונים באזור הזה.
        </p>
      ) : (
        <ol className="mt-2 grid gap-3">
          {shown.map((place) => (
            <li key={place.id}>
              <PlaceCard place={place} base={base} kids={trip.children} asOf={itinerary.start} />
            </li>
          ))}
        </ol>
      )}
    </Container>
  );
}
