import { useTrip } from "../../app/TripContext";
import { childLabel, dateRange, weekdayName } from "../../copy/format";
import { he } from "../../copy/he";
import { Chip } from "../../ui/Chip";
import { Panel } from "../../ui/Panel";
import { baseTone } from "../shared/baseTone";

/** The trip at a glance: dates with their weekdays, the bases in order, the children. */
export function TripCard() {
  const { trip, itinerary } = useTrip();
  const { start, end } = itinerary;
  const { days, rest } = dateRange(start, end);
  const isSample = trip.sample !== undefined;

  return (
    <Panel
      featured
      title={trip.title}
      sub={he.route.weekdayRange(weekdayName(start), weekdayName(end))}
      info={trip.sample?.note}
      infoLabel={he.sample.whatIsIt}
    >
      <p className="flex flex-wrap items-baseline gap-x-2 text-ink">
        {days && (
          <span className="font-num text-title leading-none font-semibold" dir="ltr">
            {days}
          </span>
        )}
        <span className="text-body text-ink-2">{rest}</span>
      </p>
      <ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-small text-ink-2">
        {trip.bases.map((base, index) => (
          <li key={base.id} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-line-3" />}
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full"
              style={{ background: baseTone(trip, base.id) }}
            />
            <span className="font-medium text-ink">{base.name}</span>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2">
        {trip.children.map((child) => (
          <Chip key={child.id}>{childLabel(child, start)}</Chip>
        ))}
        {isSample && <Chip tone="ghost">{he.sample.data}</Chip>}
      </div>
    </Panel>
  );
}
