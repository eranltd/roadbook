import { useEffect, useRef, type CSSProperties } from "react";
import { hrefFor } from "../../app/routing";
import { useTrip } from "../../app/TripContext";
import type { DatedDay } from "../../domain/itinerary";
import { shortDate, shortWeekday, weekdayName } from "../../copy/format";
import { he } from "../../copy/he";
import { baseTone } from "../shared/baseTone";

/** A sideways strip of every day, each marked with its base's colour; the open one lifts and scrolls into view. */
export function DayRail({ days, current }: { days: DatedDay[]; current: number }) {
  const { trip } = useTrip();
  const rail = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    rail.current
      ?.querySelector("[aria-current]")
      ?.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [current]);

  return (
    <ol
      ref={rail}
      aria-label={he.day.railLabel}
      className="no-scrollbar -mx-4 mt-4 flex snap-x gap-2 overflow-x-auto px-4 pt-1 pb-3"
    >
      {days.map((day) => {
        const isCurrent = day.index === current;
        const tone = { "--tone": baseTone(trip, day.base.id) } as CSSProperties;
        return (
          <li key={day.date} className="snap-start" style={tone}>
            <a
              href={hrefFor({ tab: "day", day: day.index })}
              aria-current={isCurrent ? "date" : undefined}
              aria-label={`${weekdayName(day.date)} ${shortDate(day.date)}`}
              className={`press relative grid h-[4.5rem] w-15 place-items-center content-center gap-0.5 rounded-tile transition-[background-color,box-shadow,color] duration-200 ${isCurrent ? "bg-surface text-ink shadow-[var(--shadow-lift)]" : "bg-surface-2 text-ink-2"}`}
            >
              <span className="text-caption leading-none">{shortWeekday(day.date)}</span>
              <span className="font-num text-body leading-tight font-semibold" dir="ltr">
                {shortDate(day.date)}
              </span>
              <span
                aria-hidden="true"
                className={`thumb mt-1 h-1 rounded-full bg-[var(--tone)] ${isCurrent ? "w-6" : "w-2 opacity-70"}`}
              />
            </a>
          </li>
        );
      })}
    </ol>
  );
}
