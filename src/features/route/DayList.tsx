import type { CSSProperties } from "react";
import { hrefFor } from "../../app/routing";
import { useTrip } from "../../app/TripContext";
import { shortDate, shortWeekday } from "../../copy/format";
import { he } from "../../copy/he";
import { ChevronLeft, TriangleAlert } from "../../ui/icons";
import { baseTone } from "../shared/baseTone";

/** Every day of the trip, grouped by base, each linking to its day screen. */
export function DayList() {
  const { trip, itinerary } = useTrip();

  return (
    <div className="mt-5 grid gap-6">
      {trip.bases.map((base) => {
        const tone = { "--tone": baseTone(trip, base.id) } as CSSProperties;
        return (
          <div key={base.id} style={tone}>
            <h3 className="mb-2 flex items-center gap-2 text-small font-semibold text-ink-2">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-[var(--tone)]" />
              {base.name}
            </h3>
            <ol className="card divide-y divide-line overflow-hidden">
              {itinerary.days
                .filter((day) => day.base.id === base.id)
                .map((day) => (
                  <li key={day.date}>
                    <a
                      href={hrefFor({ tab: "day", day: day.index })}
                      className="group flex min-h-16 items-center gap-3 px-3.5 py-3 transition-colors duration-200 hover:bg-surface-2 active:bg-surface-2"
                    >
                      <span className="grid w-13 shrink-0 place-items-center rounded-tile bg-surface-2 py-1.5 text-center">
                        <span
                          className="font-num block text-body leading-tight font-semibold text-[var(--tone)]"
                          dir="ltr"
                        >
                          {shortDate(day.date)}
                        </span>
                        <span className="block text-caption leading-tight text-ink-3">{shortWeekday(day.date)}</span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-body leading-snug font-medium text-ink">{day.main.title}</span>
                        {day.closure && (
                          <span className="mt-1 flex items-center gap-1.5 text-caption text-ink-2">
                            <TriangleAlert className="size-3.5 text-warn" aria-hidden="true" />
                            {he.shopping.shopsClosed}
                          </span>
                        )}
                      </span>
                      <ChevronLeft
                        className="size-4.5 shrink-0 text-ink-3 transition-transform duration-200 group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}
