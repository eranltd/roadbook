import { hrefFor } from "../../app/routing";
import { useTrip } from "../../app/TripContext";
import { shortDate, shortWeekday } from "../../copy/format";
import { he } from "../../copy/he";

/** Every day of the trip, grouped by base, each linking to its day screen. */
export function DayList() {
  const { trip, itinerary } = useTrip();

  return (
    <div className="mt-4 grid gap-5">
      {trip.bases.map((base) => (
        <div key={base.id}>
          <p className="kicker mb-2">{base.name}</p>
          <ol className="grid gap-2">
            {itinerary.days
              .filter((day) => day.base.id === base.id)
              .map((day) => (
                <li key={day.date}>
                  <a
                    href={hrefFor({ tab: "day", day: day.index })}
                    className="tile flex min-h-16 items-center gap-3 px-3 py-3"
                  >
                    <span className="w-12 shrink-0 text-center">
                      <span className="font-num block text-body font-bold text-brand" dir="ltr">
                        {shortDate(day.date)}
                      </span>
                      <span className="mt-0.5 block text-caption text-ink-3">{shortWeekday(day.date)}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-body leading-snug font-semibold text-ink">{day.main.title}</span>
                      {day.closure && (
                        <span className="mt-1 block text-caption text-warn">{he.shopping.shopsClosed}</span>
                      )}
                    </span>
                  </a>
                </li>
              ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
