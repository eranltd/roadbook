import { useState } from "react";
import { useTrip } from "../app/TripContext";
import { distanceKm, filterPlaces, fitFor, rankPlaces, sourcesByKind, type PlaceFilter } from "../domain/places";
import type { Base, Child, FitLevel, IsoDate, Place, StrollerAccess } from "../domain/types";
import { weekdayLabel } from "../lib/dates";
import { childLabel, formatKm } from "../lib/format";
import { Chip, Container, SectionTitle } from "../components/ui";

const FILTERS: { id: PlaceFilter; label: string }[] = [
  { id: "stroller", label: "עגלה" },
  { id: "playground", label: "גן" },
  { id: "toilets", label: "שירותים" },
  { id: "changingTable", label: "החתלה" },
  { id: "parking", label: "חניה" },
  { id: "food", label: "אוכל" },
  { id: "indoor", label: "מקורה" },
  { id: "outdoor", label: "בחוץ" },
  { id: "openSaturday", label: "פתוח בשבת" },
  { id: "openSunday", label: "פתוח בראשון" },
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

const STROLLER_WORD: Record<StrollerAccess, string> = {
  yes: "כן",
  partial: "חלקית",
  no: "לא",
};

function openingText(place: Place): string | null {
  const opening = place.opening;
  if (!opening) return "שעות פתיחה לא נבדקו";
  if (opening.kind === "public") return null;
  if (opening.closedWeekdays.length === 0) return "פתוח כל יום לפי האתר";
  return `סגור ב${opening.closedWeekdays.map(weekdayLabel).join(", ")} לפי האתר`;
}

function PlaceCard({ place, base, kids, asOf }: { place: Place; base: Base; kids: Child[]; asOf: IsoDate }) {
  const sources = sourcesByKind(place);
  const opening = openingText(place);

  return (
    <article className="panel p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="headline text-[24px] text-ink">{place.name}</h3>
        <span className="font-num shrink-0 text-[13px] text-ink-3" dir="ltr">
          {formatKm(distanceKm(base.location, place.location))}
        </span>
      </div>
      <p className="font-num mt-0.5 text-[12px] text-ink-3" dir="ltr">
        {place.local}
      </p>

      <ul className="mt-3 grid gap-1.5">
        {kids.map((child) => {
          const fit = fitFor(place, child.id);
          if (!fit) return null;
          return (
            <li key={child.id} className="flex items-start gap-2 text-[14px]">
              <span aria-hidden="true" className={`mt-1.5 size-2.5 shrink-0 rounded-full ${FIT_DOT[fit.level]}`} />
              <span>
                <span className="font-semibold text-ink">
                  {childLabel(child, asOf)} · {FIT_WORD[fit.level]}
                </span>
                <span className="mt-0.5 block text-ink-2">{fit.note}</span>
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-[13px] leading-snug text-ink-3">
        גיל {place.minAge}+<span className="mx-1.5">·</span>
        עגלה {STROLLER_WORD[place.stroller]}
        <span className="mx-1.5">·</span>
        {place.napNote}
        {opening && (
          <>
            <span className="mx-1.5">·</span>
            {opening}
          </>
        )}
      </p>

      {sources.family.length > 0 && (
        <div className="mt-3 rounded-tile border border-people/40 bg-people/10 px-3 py-2.5">
          <p className="text-[14px] font-semibold text-people">
            המליצו {sources.family.map((source) => source.name).join(", ")}
          </p>
          <ul className="mt-1.5 grid gap-1">
            {sources.family.map((source) => (
              <li key={source.name} className="text-[13.5px] leading-snug text-ink-2">
                {source.name}: {source.quote}
              </li>
            ))}
          </ul>
        </div>
      )}

      {sources.lookup.map((source) => (
        <div key={source.url} className="mt-2 rounded-tile border border-line-2 bg-surface-2 px-3 py-2.5">
          <p className="micro">נבדק · לא ממשפחה</p>
          <p className="mt-1 text-[13.5px] leading-snug text-ink-2">
            <a href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
              {source.title}
            </a>
            : {source.note}
          </p>
        </div>
      ))}

      {sources.unverified.map((source) => (
        <div key={source.note} className="mt-2 rounded-tile border border-dashed border-line-3 px-3 py-2.5">
          <p className="micro">לא אומת</p>
          <p className="mt-1 text-[13.5px] leading-snug text-ink-2">{source.note}</p>
        </div>
      ))}
    </article>
  );
}

export function PlacesScreen({ baseId, onBase }: { baseId: string | null; onBase: (baseId: string) => void }) {
  const { trip, itinerary } = useTrip();
  const [active, setActive] = useState<PlaceFilter[]>([]);
  const base = trip.bases.find((item) => item.id === baseId) ?? trip.bases[0];
  if (!base) return null;

  const childIds = trip.children.map((child) => child.id);
  const inArea = trip.places.filter((place) => place.baseId === base.id);
  const shown = rankPlaces(filterPlaces(inArea, active), base.location, childIds);

  const toggle = (id: PlaceFilter) => {
    setActive((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  return (
    <Container className="pt-6">
      <SectionTitle
        as="h1"
        eyebrow="הבנק"
        title="בנק המקומות"
        size="lg"
        sub="קודם אזור. בתוכו: מי המליץ, אחר כך ההתאמה, אחר כך המרחק."
      />

      <div
        role="group"
        aria-label="אזור"
        className="mt-4 grid grid-cols-3 gap-1 rounded-[12px] border border-line-2 bg-surface p-1"
      >
        {trip.bases.map((item) => {
          const on = item.id === base.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => onBase(item.id)}
              className={`relative min-h-[44px] rounded-[9px] font-display text-[16px] font-bold ${on ? "bg-surface-3 text-ink" : "text-ink-3"}`}
            >
              {item.shortLabel}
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
                className={`chip min-h-11 whitespace-nowrap ${on ? "border-desk bg-desk/10 text-desk" : "border-line-2 bg-surface-2 text-ink-2"}`}
              >
                {filter.label}
              </button>
            </li>
          );
        })}
      </ul>

      <ul className="mt-3 flex flex-wrap gap-2" aria-label="סוגי מקור">
        <li>
          <Chip tone="people">ממשפחה</Chip>
        </li>
        <li>
          <Chip tone="neutral">נבדק</Chip>
        </li>
        <li>
          <Chip tone="ghost">לא אומת</Chip>
        </li>
      </ul>

      <h2 className="section-label mt-5">
        {shown.length === 1 ? "מקום אחד" : `${shown.length} מקומות`} ב{base.name}
      </h2>

      {shown.length === 0 ? (
        <p className="tile mt-2 border-dashed px-4 py-8 text-center text-[15px] text-ink-2">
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
