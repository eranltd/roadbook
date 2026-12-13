import { useMemo, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { hrefFor, navigate } from "../../app/routing";
import { useTrip } from "../../app/TripContext";
import { childLabel, shortDate, weekdayName } from "../../copy/format";
import { he } from "../../copy/he";
import { PLACE_ABOUT } from "../../data/about/places";
import { basePhoto } from "../../data/photos";
import { buildChapters, type Attraction, type Chapter, type KidNote, type TimelineEntry } from "../../domain/chapters";
import type { Child, IsoDate } from "../../domain/types";
import { closureText } from "../../copy/format";
import { Bed, ChevronLeft, ChevronRight, ListOrdered, Moon, Sunrise, Utensils } from "../../ui/icons";
import { Notice } from "../../ui/Notice";
import { PhotoImage } from "../../ui/PhotoImage";
import { nightOfDay, pickOf } from "../stays/lodging";
import { baseTone } from "../shared/baseTone";
import { DriveText } from "./DriveText";

const copy = he.chapter;
const SLOT_ICON = { morning: Sunrise, nap: Bed, noon: Utensils, evening: Moon } as const;
const dmy = (iso: IsoDate) => iso.split("-").reverse().join(".");

function Slot({ entry, kids, asOf }: { entry: TimelineEntry; kids: Map<string, Child>; asOf: IsoDate }) {
  switch (entry.slot) {
    case "morning":
      return (
        <>
          <p className="text-body font-medium text-ink">{entry.stop.title}</p>
          <p className="mt-0.5 text-small text-ink-2">
            <DriveText drive={entry.drive} /> · {copy.breakfast(entry.breakfast)}
          </p>
        </>
      );
    case "nap":
      return (
        <ul className="text-small text-ink-2">
          {entry.naps.map((nap) => {
            const child = kids.get(nap.childId);
            return (
              <li key={nap.childId}>
                <span className="font-medium text-ink">{child ? childLabel(child, asOf) : nap.childId}</span>
                {": "}
                {nap.window && (
                  <span className="font-num" dir="ltr">
                    {nap.window.from}–{nap.window.to}
                  </span>
                )}
                {nap.window && nap.note && ", "}
                {nap.note}
              </li>
            );
          })}
        </ul>
      );
    case "noon":
      return <p className="text-body text-ink">{entry.lunch}</p>;
    case "evening":
      return <p className="text-body text-ink">{entry.dinner}</p>;
  }
}

function Notes({
  title,
  notes,
  kids,
  asOf,
}: {
  title: string;
  notes: KidNote[];
  kids: Map<string, Child>;
  asOf: IsoDate;
}) {
  if (!notes.length) return null;
  return (
    <div className="mt-3">
      <p className="text-caption font-semibold text-ink-3">{title}</p>
      <ul className="mt-1 grid gap-1 text-small text-ink">
        {notes.map((item) => (
          <li key={item.note}>
            <span className="font-medium">
              {item.childIds
                .map((id) => {
                  const child = kids.get(id);
                  return child ? childLabel(child, asOf) : id;
                })
                .join(", ")}
            </span>
            {": "}
            {item.note}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AttractionCard({ item, kids, asOf }: { item: Attraction; kids: Map<string, Child>; asOf: IsoDate }) {
  return (
    <li className="card p-4">
      <article aria-labelledby={`about-${item.place.id}`}>
        <p className="text-caption text-ink-3">{copy.roles[item.role]}</p>
        <h3 id={`about-${item.place.id}`} className="headline text-lead text-ink">
          {item.place.name}
        </h3>
        {item.about ? (
          <>
            <p className="mt-1.5 text-body text-ink-2">{item.about.text}</p>
            <p className="mt-1.5 text-caption text-ink-3">
              {copy.source}:{" "}
              {item.about.sources.map((source, index) => (
                <span key={source.url}>
                  {index > 0 && " · "}
                  <a href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    {source.name}
                  </a>{" "}
                  <span className="font-num">({copy.checked(dmy(source.checkedAt))})</span>
                </span>
              ))}
            </p>
          </>
        ) : (
          <p className="mt-1.5 text-small text-ink-3">{copy.noAbout}</p>
        )}
        <Notes title={copy.love} notes={item.love} kids={kids} asOf={asOf} />
        <Notes title={copy.careful} notes={item.careful} kids={kids} asOf={asOf} />
        {item.notes.length > 0 && (
          <div className="mt-3">
            <p className="text-caption font-semibold text-ink-3">{copy.notes}</p>
            <ul className="mt-1 grid gap-1 text-small text-ink-2">
              {item.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </li>
  );
}

function ChapterIndex({ chapters, current }: { chapters: Chapter[]; current: number }) {
  return (
    <details className="card mt-4 px-4 py-1">
      <summary className="press flex min-h-11 cursor-pointer items-center gap-2 text-body font-medium text-ink">
        <ListOrdered className="size-4.5 text-brand" aria-hidden="true" />
        {copy.index}
      </summary>
      <ol className="divide-y divide-line pb-2">
        {chapters.map((chapter) => (
          <li key={chapter.index}>
            <a
              href={hrefFor({ tab: "day", day: chapter.index })}
              aria-current={chapter.index === current ? "page" : undefined}
              className={`flex min-h-11 items-baseline gap-2 py-2 text-small ${chapter.index === current ? "font-semibold text-ink" : "text-ink-2"}`}
            >
              <span className="hand text-title-sm leading-none text-brand">{chapter.number}</span>
              <span className="flex-1">{chapter.title}</span>
              <span className="font-num text-caption text-ink-3" dir="ltr">
                {shortDate(chapter.day.date)}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}

/** A day as a chapter: opening, the day's timeline, then what each place is and what suits the children. */
export function ChapterScreen({ index }: { index: number }) {
  const { trip, itinerary, entry } = useTrip();
  const chapters = useMemo(() => buildChapters(trip, itinerary.days, PLACE_ABOUT), [trip, itinerary.days]);
  const kids = useMemo(() => new Map(trip.children.map((child) => [child.id, child])), [trip.children]);
  const touch = useRef<{ x: number; y: number } | null>(null);
  // Which way the page turned, from the last chapter shown (state, not a ref, so render stays pure).
  const [shown, setShown] = useState({ index, direction: "next" as "next" | "prev" });
  if (shown.index !== index) setShown({ index, direction: index > shown.index ? "next" : "prev" });
  const direction = shown.index !== index ? (index > shown.index ? "next" : "prev") : shown.direction;

  const chapter = chapters[index];
  if (!chapter) return null;
  const prev = chapters[index - 1];
  const next = chapters[index + 1];
  const go = (target: Chapter | undefined) => target && navigate({ tab: "day", day: target.index });
  const photo = basePhoto(chapter.day.base.id);
  const asOf = itinerary.start;
  const night = nightOfDay(entry.areas, chapter.index);
  const sleeps = night ? pickOf(night.area) : undefined;

  // Hebrew reads right to left, so the next page comes from the left: a swipe toward the right turns forward.
  const onTouchStart = (event: TouchEvent) => {
    const point = event.touches[0];
    touch.current = point ? { x: point.clientX, y: point.clientY } : null;
  };
  const onTouchEnd = (event: TouchEvent) => {
    const start = touch.current;
    const point = event.changedTouches[0];
    touch.current = null;
    if (!start || !point) return;
    const dx = point.clientX - start.x;
    const dy = point.clientY - start.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    go(dx > 0 ? next : prev);
  };

  const pager = (
    <nav
      aria-label={copy.position(chapter.number, chapters.length)}
      className="mt-6 flex items-center justify-between gap-3"
    >
      <a
        href={prev ? hrefFor({ tab: "day", day: prev.index }) : undefined}
        aria-disabled={prev ? undefined : "true"}
        className={`press inline-flex min-h-11 items-center gap-1 rounded-chip px-3 text-small font-medium ${prev ? "bg-surface-2 text-ink" : "pointer-events-none text-ink-3 opacity-40"}`}
      >
        <ChevronRight className="size-4.5" aria-hidden="true" />
        {copy.prev}
      </a>
      <span className="font-num text-caption text-ink-3" aria-hidden="true">
        {chapter.number}/{chapters.length}
      </span>
      <a
        href={next ? hrefFor({ tab: "day", day: next.index }) : undefined}
        aria-disabled={next ? undefined : "true"}
        className={`press inline-flex min-h-11 items-center gap-1 rounded-chip px-3 text-small font-medium ${next ? "bg-brand text-on-brand" : "pointer-events-none text-ink-3 opacity-40"}`}
      >
        {copy.next}
        <ChevronLeft className="size-4.5" aria-hidden="true" />
      </a>
    </nav>
  );

  return (
    <div style={{ "--tone": baseTone(trip, chapter.day.base.id) } as CSSProperties}>
      <ChapterIndex chapters={chapters} current={index} />
      <article
        key={chapter.index}
        aria-labelledby="chapter-title"
        data-turn={direction}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="chapter-turn mt-5"
      >
        <header>
          <h2 id="chapter-title" className="headline text-title text-ink">
            <span className="hand block text-display leading-none text-brand">{copy.number(chapter.number)}:</span>
            {chapter.title}
          </h2>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-small text-ink-2">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-[var(--tone)]" />
            <span className="font-medium text-ink">{chapter.day.base.name}</span>
            <span className="text-ink-3">·</span>
            <span>{weekdayName(chapter.day.date)}</span>
            <span className="font-num" dir="ltr">
              {shortDate(chapter.day.date)}
            </span>
          </p>
          {night && (
            <p className="mt-1 text-small text-ink-2" data-testid="chapter-lodging">
              {he.stays.lodging(sleeps?.name ?? night.area.name, night.inArea, night.area.nights)}
              {night.area.leg &&
                night.inLeg !== null &&
                ` (${he.stays.legSuffix(night.inLeg, night.area.leg.total, night.area.leg.name)})`}
            </p>
          )}
          {photo && (
            <PhotoImage
              photo={photo}
              width={1080}
              height={608}
              eager
              className="mt-3 aspect-[16/9] w-full rounded-card"
            />
          )}
          <p className="mt-3 text-lead text-ink">{chapter.summary ?? copy.noSummary(chapter.day.base.name)}</p>
        </header>

        {chapter.day.closure && <Notice className="mt-3">{closureText(chapter.day.closure)}</Notice>}

        <section aria-labelledby="chapter-timeline" className="mt-7">
          <h3 id="chapter-timeline" className="headline text-lead text-ink">
            {copy.timeline}
          </h3>
          <ol className="mt-3 border-s-2 border-line-2 ps-4">
            {chapter.timeline.map((entry) => {
              const Icon = SLOT_ICON[entry.slot];
              return (
                <li key={entry.slot} className="relative pb-4 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -start-[1.6rem] top-0.5 grid size-5 place-items-center rounded-full bg-bg text-brand"
                  >
                    <Icon className="size-4" />
                  </span>
                  <p className="text-caption font-semibold text-ink-3">{copy.slots[entry.slot]}</p>
                  <Slot entry={entry} kids={kids} asOf={asOf} />
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="chapter-places" className="mt-7">
          <h3 id="chapter-places" className="headline text-lead text-ink">
            {copy.places}
          </h3>
          {chapter.attractions.length ? (
            <ul className="mt-3 grid gap-3">
              {chapter.attractions.map((item) => (
                <AttractionCard key={item.place.id} item={item} kids={kids} asOf={asOf} />
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-small text-ink-3">{copy.noPlaces}</p>
          )}
        </section>
      </article>
      {pager}
      <p className="mt-2 text-center text-caption text-ink-3">{copy.swipeHint}</p>
    </div>
  );
}
