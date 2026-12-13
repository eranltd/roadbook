import { distanceKm, fitFor, roughMinutes } from "../../domain/places";
import type { Child, IsoDate, LatLng, Place } from "../../domain/types";
import { childLabel, formatDuration, formatFromYou, weekdayNameOf } from "../../copy/format";
import { he } from "../../copy/he";
import { placePhoto } from "../../data/photos";
import { Landmark, Trees } from "../../ui/icons";
import { PhotoImage } from "../../ui/PhotoImage";
import { FIT_DOT_CLASS } from "./fitDot";
import { PlaceSources } from "./PlaceSources";
import { NavButtons } from "../shared/NavButtons";

/** Null for a public space, where opening hours do not apply. */
function openingText(place: Place): string | null {
  const { opening } = place;
  if (!opening) return he.places.openingUnchecked;
  if (opening.kind === "public") return null;
  if (opening.closedWeekdays.length === 0) return he.places.openEveryDay;
  return he.places.closedOn(opening.closedWeekdays.map(weekdayNameOf).join(", "));
}

/** A sourced closing only: today first, then the weekend days families plan around. */
function closedFlag(place: Place, today: number): string | null {
  const { opening } = place;
  if (opening?.kind !== "listed") return null;
  if (opening.closedWeekdays.includes(today as 0)) return he.places.closedToday;
  if (opening.closedWeekdays.includes(0)) return he.places.closedSunday;
  if (opening.closedWeekdays.includes(6)) return he.places.closedSaturday;
  return null;
}

type PlaceCardProps = {
  place: Place;
  /** The device's real position, or null: with none, no distance is shown. */
  user: LatLng | null;
  kids: Child[];
  /** The day children's ages are counted on. */
  asOf: IsoDate;
  /** The base's colour, for the icon tile of a place with no photo. */
  tone: string;
};

/** A real photo of the place when there is one; otherwise an icon for indoors or outdoors, never a stock image. */
function PlaceThumb({ place, tone }: { place: Place; tone: string }) {
  const photo = placePhoto(place.id);
  if (photo) {
    return <PhotoImage photo={photo} width={240} height={240} alt="" className="size-16 shrink-0 rounded-tile" />;
  }
  const Icon = place.setting === "indoor" ? Landmark : Trees;
  return (
    <span
      aria-hidden="true"
      className="grid size-16 shrink-0 place-items-center rounded-tile"
      style={{ background: `color-mix(in oklch, ${tone} 14%, transparent)`, color: tone }}
    >
      <Icon className="size-7" strokeWidth={1.8} />
    </span>
  );
}

export function PlaceCard({ place, user, kids, asOf, tone }: PlaceCardProps) {
  const opening = openingText(place);
  const km = user ? distanceKm(user, place.location) : null;
  const rough = km === null ? null : roughMinutes(km);
  const closed = closedFlag(place, new Date().getDay());

  return (
    <article id={`place-${place.id}`} className="card scroll-mt-28 p-4">
      <div className="flex items-start gap-3.5">
        <PlaceThumb place={place} tone={tone} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="headline text-lead text-ink">{place.name}</h3>
            {km !== null && (
              <span className="chip shrink-0 bg-surface-2 text-ink-2">
                <span className="font-num">{formatFromYou(km)}</span>
                <span className="sr-only"> {he.places.airDistance}</span>
              </span>
            )}
          </div>
          <p className="mt-0.5 text-caption text-ink-3" dir="ltr">
            {place.local}
          </p>
          {km !== null && (
            <p className="mt-1 text-caption text-ink-3">
              {[he.places.airDistance, rough && he.places.estimate(formatDuration(rough.minutes), rough.walk)]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
          {closed && <p className="chip mt-1.5 bg-surface-2 text-caption font-semibold text-warn">{closed}</p>}
        </div>
      </div>

      <ul className="mt-4 grid gap-2">
        {kids.map((child) => {
          const fit = fitFor(place, child.id);
          if (!fit) return null;
          return (
            <li key={child.id} className="flex items-start gap-2 text-small">
              <span
                aria-hidden="true"
                className={`mt-[0.45rem] size-2.5 shrink-0 rounded-full ${FIT_DOT_CLASS[fit.level]}`}
              />
              <span>
                <span className="font-medium text-ink">
                  {childLabel(child, asOf)} · {he.places.fit[fit.level]}
                </span>
                <span className="mt-0.5 block text-ink-2">{fit.note}</span>
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-caption text-ink-3">
        {[
          place.minAge !== undefined ? he.places.minAge(place.minAge) : null,
          he.places.stroller(place.stroller),
          place.napNote || null,
          opening,
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>

      <NavButtons to={place.location} name={place.name} />

      <PlaceSources place={place} />
    </article>
  );
}
