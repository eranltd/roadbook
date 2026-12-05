import { useState } from "react";
import { PLACES, type FitLevel, type Place } from "../data/places";
import { SAMPLE_TRIP } from "../data/sampleTrip";
import type { AreaId } from "../lib/nav";
import { familySources, filterPlaces, formatKm, rankPlaces, distanceKm, type FilterId } from "../lib/rank";
import { BASE_POINT } from "../data/places";
import { Chip, Container, SectionTitle } from "../components/ui";

const AREAS: { id: AreaId; label: string }[] = [
  { id: "verona", label: "ורונה" },
  { id: "riva", label: "ריווה" },
  { id: "dolomites", label: "הרים" },
];

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "stroller", label: "עגלה" },
  { id: "playground", label: "גן" },
  { id: "toilets", label: "שירותים" },
  { id: "changingTable", label: "החתלה" },
  { id: "parking", label: "חניה" },
  { id: "food", label: "אוכל" },
  { id: "indoor", label: "מקורה" },
  { id: "outdoor", label: "בחוץ" },
  { id: "saturday", label: "שבת" },
  { id: "sunday", label: "ראשון" },
];

const FIT_WORD: Record<FitLevel, string> = {
  green: "מתאים",
  yellow: "בהסתייגות",
  red: "לא מתאים",
};

const FIT_DOT: Record<FitLevel, string> = {
  green: "bg-up",
  yellow: "bg-wait",
  red: "bg-down",
};

const KIDS = SAMPLE_TRIP.children.map((child) => child.id);

function PlaceCard({ place, area }: { place: Place; area: AreaId }) {
  const family = familySources(place);
  const lookedUp = place.sources.filter((source) => source.kind === "lookup");
  const unverified = place.sources.filter((source) => source.kind === "unverified");
  const km = distanceKm(BASE_POINT[area], place);

  return (
    <article className="panel p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="headline text-[24px] text-ink">{place.name}</h3>
        <span className="font-num shrink-0 text-[13px] text-ink-3" dir="ltr">
          {formatKm(km)}
        </span>
      </div>
      <p className="font-num mt-0.5 text-[12px] text-ink-3" dir="ltr">
        {place.local}
      </p>

      <ul className="mt-3 grid gap-1.5">
        {SAMPLE_TRIP.children.map((child) => {
          const fit = place.fit[child.id];
          if (!fit) return null;
          return (
            <li key={child.id} className="flex items-start gap-2 text-[14px]">
              <span aria-hidden="true" className={`mt-1.5 size-2.5 shrink-0 rounded-full ${FIT_DOT[fit.level]}`} />
              <span>
                <span className="font-semibold text-ink">
                  {child.label} · {FIT_WORD[fit.level]}
                </span>
                <span className="mt-0.5 block text-ink-2">{fit.note}</span>
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-[13px] leading-snug text-ink-3">
        גיל {place.minAge}+
        <span className="mx-1.5">·</span>
        עגלה {place.stroller === "yes" ? "כן" : place.stroller === "partial" ? "חלקית" : "לא"}
        <span className="mx-1.5">·</span>
        {place.nap}
      </p>

      {family.length > 0 && (
        <div className="mt-3 rounded-tile border border-people/40 bg-people/10 px-3 py-2.5">
          <p className="text-[14px] font-semibold text-people">המליצו {family.map((source) => source.name).join(", ")}</p>
          <ul className="mt-1.5 grid gap-1">
            {family.map((source) => (
              <li key={source.name} className="text-[13.5px] leading-snug text-ink-2">
                {source.name}: {source.quote}
              </li>
            ))}
          </ul>
        </div>
      )}

      {lookedUp.map((source) => (
        <div key={source.name} className="mt-2 rounded-tile border border-line-2 bg-surface-2 px-3 py-2.5">
          <p className="micro">נבדק · לא ממשפחה</p>
          <p className="mt-1 text-[13.5px] leading-snug text-ink-2">
            {source.name}: {source.note}
          </p>
        </div>
      ))}

      {unverified.map((source) => (
        <div key={source.note} className="mt-2 rounded-tile border border-dashed border-line-3 px-3 py-2.5">
          <p className="micro">לא אומת</p>
          <p className="mt-1 text-[13.5px] leading-snug text-ink-2">{source.note}</p>
        </div>
      ))}
    </article>
  );
}

export function PlacesScreen({ area, onArea }: { area: AreaId; onArea: (area: AreaId) => void }) {
  const [active, setActive] = useState<FilterId[]>([]);
  const inArea = PLACES.filter((place) => place.areaId === area);
  const shown = rankPlaces(filterPlaces(inArea, active), area, KIDS);

  const toggle = (id: FilterId) => {
    setActive((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  return (
    <Container className="pt-6">
      <SectionTitle
        as="h1"
        id="page-title"
        eyebrow="הבנק"
        title="בנק המקומות"
        size="lg"
        sub="קודם אזור. בתוכו: מי המליץ, אחר כך ההתאמה, אחר כך המרחק."
      />

      <div role="group" aria-label="אזור" className="mt-4 grid grid-cols-3 gap-1 rounded-[12px] border border-line-2 bg-surface p-1">
        {AREAS.map((item) => {
          const on = item.id === area;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => onArea(item.id)}
              className={`relative min-h-[44px] rounded-[9px] font-display text-[16px] font-bold ${on ? "bg-surface-3 text-ink" : "text-ink-3"}`}
            >
              {item.label}
              {on && <span aria-hidden="true" className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-desk" />}
            </button>
          );
        })}
      </div>

      <ul className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4">
        {FILTERS.map((filter) => {
          const on = active.includes(filter.id);
          return (
            <li key={filter.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(filter.id)}
                className={`chip min-h-11 ${on ? "border-desk bg-desk/10 text-desk" : "border-line-2 bg-surface-2 text-ink-2"}`}
              >
                {filter.label}
              </button>
            </li>
          );
        })}
      </ul>

      <ul className="mt-3 flex flex-wrap gap-2" aria-label="סוגי מקור">
        <li><Chip tone="people">ממשפחה</Chip></li>
        <li><Chip tone="neutral">נבדק</Chip></li>
        <li><Chip tone="ghost">לא אומת</Chip></li>
      </ul>

      {shown.length === 0 ? (
        <p className="tile mt-4 border-dashed px-4 py-8 text-center text-[15px] text-ink-2">אין מקום שעומד בכל הסינונים באזור הזה.</p>
      ) : (
        <ol className="mt-4 grid gap-3">
          {shown.map((place) => (
            <li key={place.id}>
              <PlaceCard place={place} area={area} />
            </li>
          ))}
        </ol>
      )}
    </Container>
  );
}
