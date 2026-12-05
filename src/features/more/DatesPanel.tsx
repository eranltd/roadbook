import { useTrip } from "../../app/TripContext";
import { isIsoDate } from "../../domain/calendar";
import { dateRange } from "../../copy/format";
import { he } from "../../copy/he";
import { Section } from "../../ui/Section";
import { ShoppingClosedNotice } from "../shared/ShoppingClosedNotice";

/** Move the whole trip: every day, weekday and closure follows the new start. */
export function DatesPanel() {
  const { trip, itinerary, setStart } = useTrip();
  const { days, rest } = dateRange(itinerary.start, itinerary.end);

  return (
    <Section title={he.more.dates.title} framed className="mt-5">
      <label className="mt-3 block text-small text-ink-2">
        {he.more.dates.start}
        <input
          type="date"
          value={itinerary.start}
          onChange={(event) => {
            if (isIsoDate(event.target.value)) setStart(event.target.value);
          }}
          className="font-num mt-1.5 block min-h-12 w-full rounded-tile border border-line-2 bg-surface-2 px-3 text-control text-ink"
        />
      </label>
      <p className="mt-3 text-body text-ink">
        {days && (
          <>
            <span className="font-num font-bold" dir="ltr">
              {days}
            </span>{" "}
          </>
        )}
        <span className="text-ink-2">{rest}</span>
      </p>
      <ShoppingClosedNotice />
      <button
        type="button"
        onClick={() => setStart(null)}
        className="mt-3 inline-flex min-h-11 items-center rounded-tile border border-line-2 bg-surface-2 px-4 text-body font-semibold text-ink"
      >
        {trip.sample ? he.more.dates.resetSample : he.more.dates.reset}
      </button>
    </Section>
  );
}
