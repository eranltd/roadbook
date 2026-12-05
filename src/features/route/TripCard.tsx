import { useTrip } from "../../app/TripContext";
import { childLabel, dateRange, weekdayName } from "../../copy/format";
import { he } from "../../copy/he";
import { Chip } from "../../ui/Chip";
import { Panel } from "../../ui/Panel";

/** The trip at a glance: dates with their weekdays, the bases in order, the children. */
export function TripCard() {
  const { trip, itinerary } = useTrip();
  const { start, end } = itinerary;
  const { days, rest } = dateRange(start, end);
  const isSample = trip.sample !== undefined;

  return (
    <Panel
      hero
      eyebrow={isSample ? he.sample.tripEyebrow : undefined}
      title={trip.title}
      sub={he.route.weekdayRange(weekdayName(start), weekdayName(end))}
      badge={isSample ? <Chip tone="people">{he.sample.tag}</Chip> : undefined}
      info={trip.sample?.note}
      infoLabel={he.sample.whatIsIt}
    >
      <p className="flex flex-wrap items-baseline gap-x-2 text-ink">
        {days && (
          <span className="font-num text-title leading-none font-bold tracking-[-0.03em]" dir="ltr">
            {days}
          </span>
        )}
        <span className="text-body text-ink-2">{rest}</span>
      </p>
      <ol className="mt-4">
        {trip.bases.map((base, index) => {
          const isLast = index === trip.bases.length - 1;
          return (
            <li key={base.id} className="grid grid-cols-[1.375rem_minmax(0,1fr)] gap-3">
              <div className="flex flex-col items-center">
                <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-brand shadow-[0_0_10px_var(--brand-glow)]" />
                {!isLast && <span className="my-1 w-px flex-1 bg-line-3" />}
              </div>
              <div className={isLast ? "" : "pb-4"}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="headline text-title-sm text-ink">{base.name}</span>
                  <span className="micro">{base.role}</span>
                </div>
                <p className="font-num mt-0.5 text-caption text-ink-3" dir="ltr">
                  {base.local}
                </p>
              </div>
            </li>
          );
        })}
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
