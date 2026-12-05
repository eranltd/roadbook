import type { CSSProperties } from "react";
import { hrefFor } from "../../app/routing";
import { useTrip } from "../../app/TripContext";
import { shortDate } from "../../copy/format";
import { he } from "../../copy/he";
import { basePhoto } from "../../data/photos";
import { ChevronLeft, MapPin } from "../../ui/icons";
import { PhotoImage } from "../../ui/PhotoImage";
import { baseTone } from "../shared/baseTone";

/**
 * The route as a ribbon: each base is its own landscape, joined in driving order by a line in the base's colour.
 * Tapping a base opens its places.
 */
export function RouteRibbon() {
  const { trip, itinerary } = useTrip();

  return (
    <>
      <ol className="mt-5 grid gap-0">
        {trip.bases.map((base, index) => {
          const days = itinerary.days.filter((day) => day.base.id === base.id);
          const first = days[0];
          const last = days[days.length - 1];
          const photo = basePhoto(base.id);
          const isLast = index === trip.bases.length - 1;
          const tone = { "--tone": baseTone(trip, base.id), "--i": index } as CSSProperties;

          return (
            <li key={base.id} className="rise grid grid-cols-[1.5rem_minmax(0,1fr)] gap-3" style={tone}>
              <div aria-hidden="true" className="flex flex-col items-center pt-4">
                <span className="size-4 shrink-0 rounded-full border-[3px] border-[var(--tone)] bg-surface" />
                {!isLast && <span className="mt-1 w-1 flex-1 rounded-full bg-[var(--tone)] opacity-45" />}
              </div>
              <a
                href={hrefFor({ tab: "places", baseId: base.id })}
                aria-label={he.route.openPlaces(base.name)}
                className={`group press card block overflow-hidden ${isLast ? "" : "mb-4"}`}
              >
                {photo ? (
                  <span className="relative block">
                    <PhotoImage
                      photo={photo}
                      width={1080}
                      height={608}
                      eager={index === 0}
                      className="aspect-[16/9] w-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                    />
                  </span>
                ) : (
                  <span className="grid aspect-[16/9] place-items-center bg-surface-2 text-[var(--tone)]">
                    <MapPin className="size-8" aria-hidden="true" />
                  </span>
                )}
                <span className="flex items-center gap-3 px-4 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2">
                      <span className="headline text-lead text-ink">{base.name}</span>
                      <span className="text-caption text-ink-3" dir="ltr">
                        {base.local}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-small text-ink-2">
                      {base.role} · {he.route.baseDays(days.length)}
                      {first && last && (
                        <>
                          {" · "}
                          <span className="font-num" dir="ltr">
                            {first === last
                              ? shortDate(first.date)
                              : `${shortDate(first.date)}–${shortDate(last.date)}`}
                          </span>
                        </>
                      )}
                    </span>
                  </span>
                  <ChevronLeft
                    className="size-5 shrink-0 text-ink-3 transition-transform duration-200 group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-caption text-ink-3">
        <a href="#more" className="underline decoration-line-3 underline-offset-3">
          {he.route.photosLine}
        </a>
      </p>
    </>
  );
}
