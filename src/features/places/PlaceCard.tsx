import { distanceKm, fitFor } from "../../domain/places";
import type { Base, Child, IsoDate, Place } from "../../domain/types";
import { weekdayLabel } from "../../lib/dates";
import { childLabel, formatKm } from "../../lib/format";
import { FIT_DOT_CLASS, FIT_LABEL, STROLLER_LABEL } from "./labels";
import { PlaceSources } from "./PlaceSources";

/** Null for a public space, where opening hours do not apply. */
function openingText(place: Place): string | null {
  const { opening } = place;
  if (!opening) return "שעות פתיחה לא נבדקו";
  if (opening.kind === "public") return null;
  if (opening.closedWeekdays.length === 0) return "פתוח כל יום לפי האתר";
  return `סגור ב${opening.closedWeekdays.map(weekdayLabel).join(", ")} לפי האתר`;
}

type PlaceCardProps = {
  place: Place;
  base: Base;
  kids: Child[];
  /** The day children's ages are counted on. */
  asOf: IsoDate;
};

export function PlaceCard({ place, base, kids, asOf }: PlaceCardProps) {
  const opening = openingText(place);

  return (
    <article className="panel p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="headline text-title-sm text-ink">{place.name}</h3>
        <span className="font-num shrink-0 text-caption text-ink-3" dir="ltr">
          {formatKm(distanceKm(base.location, place.location))}
        </span>
      </div>
      <p className="font-num mt-0.5 text-caption text-ink-3" dir="ltr">
        {place.local}
      </p>

      <ul className="mt-3 grid gap-1.5">
        {kids.map((child) => {
          const fit = fitFor(place, child.id);
          if (!fit) return null;
          return (
            <li key={child.id} className="flex items-start gap-2 text-small">
              <span
                aria-hidden="true"
                className={`mt-1.5 size-2.5 shrink-0 rounded-full ${FIT_DOT_CLASS[fit.level]}`}
              />
              <span>
                <span className="font-semibold text-ink">
                  {childLabel(child, asOf)} · {FIT_LABEL[fit.level]}
                </span>
                <span className="mt-0.5 block text-ink-2">{fit.note}</span>
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-caption leading-snug text-ink-3">
        גיל {place.minAge}+<span className="mx-1.5">·</span>
        עגלה {STROLLER_LABEL[place.stroller]}
        <span className="mx-1.5">·</span>
        {place.napNote}
        {opening && (
          <>
            <span className="mx-1.5">·</span>
            {opening}
          </>
        )}
      </p>

      <PlaceSources place={place} />
    </article>
  );
}
