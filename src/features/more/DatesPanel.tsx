import { useTrip } from "../../app/TripContext";
import { isIsoDate } from "../../domain/calendar";
import { shoppingDaysClosed } from "../../domain/itinerary";
import { rangeParts, shortDate } from "../../lib/dates";
import { Notice } from "../../ui/Notice";
import { Section } from "../../ui/Section";

/** Move the whole trip: every day, weekday and closure follows the new start. */
export function DatesPanel() {
  const { trip, itinerary, setStart } = useTrip();
  const { numeric, rest } = rangeParts(itinerary.start, itinerary.end);
  const shoppingClosed = shoppingDaysClosed(itinerary);

  return (
    <Section title="התאריכים" framed className="mt-5">
      <label className="mt-3 block text-small text-ink-2">
        יום היציאה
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
        <span className="font-num font-bold" dir="ltr">
          {numeric}
        </span>{" "}
        <span className="text-ink-2">{rest}</span>
      </p>
      {shoppingClosed.length > 0 && (
        <Notice className="mt-3">
          יום הקניות יוצא ביום שהחנויות סגורות ({shoppingClosed.map((day) => shortDate(day.date)).join(", ")}).
        </Notice>
      )}
      <button
        type="button"
        onClick={() => setStart(null)}
        className="mt-3 inline-flex min-h-11 items-center rounded-tile border border-line-2 bg-surface-2 px-4 text-body font-semibold text-ink"
      >
        {trip.sample ? "חזרה לתאריכי הדוגמה" : "חזרה לתאריכים המקוריים"}
      </button>
    </Section>
  );
}
