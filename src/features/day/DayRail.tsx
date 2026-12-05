import { useEffect, useRef } from "react";
import { hrefFor } from "../../app/routing";
import type { DatedDay } from "../../domain/itinerary";
import { shortDate, shortWeekday, weekdayName } from "../../copy/format";
import { he } from "../../copy/he";

/** A sideways strip of every day; the open one scrolls into view. */
export function DayRail({ days, current }: { days: DatedDay[]; current: number }) {
  const rail = useRef<HTMLOListElement>(null);

  useEffect(() => {
    rail.current?.querySelector("[aria-current]")?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [current]);

  return (
    <ol
      ref={rail}
      aria-label={he.day.railLabel}
      className="no-scrollbar -mx-4 mt-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1"
    >
      {days.map((day) => {
        const isCurrent = day.index === current;
        return (
          <li key={day.date} className="snap-start">
            <a
              href={hrefFor({ tab: "day", day: day.index })}
              aria-current={isCurrent ? "date" : undefined}
              aria-label={`${weekdayName(day.date)} ${shortDate(day.date)}`}
              className={`grid h-16 w-17 place-items-center rounded-tile border ${isCurrent ? "border-brand bg-brand/10 text-ink" : "border-line bg-surface-2 text-ink-2"}`}
            >
              <span className="font-num text-body leading-none font-bold" dir="ltr">
                {shortDate(day.date)}
              </span>
              <span className="text-caption">{shortWeekday(day.date)}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
