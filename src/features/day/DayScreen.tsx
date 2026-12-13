import type { CSSProperties } from "react";
import { useTrip } from "../../app/TripContext";
import { clampDayIndex } from "../../domain/itinerary";
import { closureText, shortDate, weekdayName } from "../../copy/format";
import { he } from "../../copy/he";
import { basePhoto } from "../../data/photos";
import { Chip } from "../../ui/Chip";
import { Container } from "../../ui/Container";
import { Bed, Utensils } from "../../ui/icons";
import { Notice } from "../../ui/Notice";
import { PhotoImage } from "../../ui/PhotoImage";
import { Section } from "../../ui/Section";
import { SectionTitle } from "../../ui/SectionTitle";
import { baseTone } from "../shared/baseTone";
import { hrefFor } from "../../app/routing";
import { BookOpen, CalendarDays } from "../../ui/icons";
import { ChapterScreen } from "./ChapterScreen";
import { DayRail } from "./DayRail";
import { MealList } from "./MealList";
import { NapList } from "./NapList";
import { PlanPanels } from "./PlanPanels";

/** Plan or chapters: two ways to read the same days, kept on the same day when switching. */
function ModeSwitch({ day, read }: { day: number; read: boolean }) {
  const item =
    "press inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-chip text-small font-medium";
  return (
    <nav aria-label={he.day.modes.label} className="mt-4 flex gap-1 rounded-chip bg-surface-2 p-1">
      <a
        href={hrefFor({ tab: "day", day })}
        aria-current={read ? undefined : "page"}
        className={`${item} ${read ? "text-ink-2" : "bg-surface text-ink shadow-[var(--shadow-lift)]"}`}
      >
        <CalendarDays className="size-4" aria-hidden="true" />
        {he.day.modes.plan}
      </a>
      <a
        href={hrefFor({ tab: "day", day, read: true })}
        aria-current={read ? "page" : undefined}
        className={`${item} ${read ? "bg-surface text-ink shadow-[var(--shadow-lift)]" : "text-ink-2"}`}
      >
        <BookOpen className="size-4" aria-hidden="true" />
        {he.day.modes.read}
      </a>
    </nav>
  );
}

export function DayScreen({ day, read = false }: { day: number; read?: boolean }) {
  const { itinerary } = useTrip();
  const index = clampDayIndex(day, itinerary);
  const current = itinerary.days[index];
  if (!current) return null; // a trip with no days; validateTrip reports it

  return (
    <Container className="pt-5">
      <SectionTitle as="h1" title={he.day.title} size="lg" sub={he.day.sub} />
      <ModeSwitch day={index} read={read} />
      {read ? <ChapterScreen index={index} /> : <DayPlanView index={index} />}
    </Container>
  );
}

function DayPlanView({ index }: { index: number }) {
  const { trip, itinerary } = useTrip();
  const current = itinerary.days[index];
  if (!current) return null;
  const photo = basePhoto(current.base.id);
  const tone = { "--tone": baseTone(trip, current.base.id) } as CSSProperties;
  return (
    <>
      <DayRail days={itinerary.days} current={index} />

      <div className="mt-5" style={tone}>
        {photo && (
          <PhotoImage
            key={current.base.id}
            photo={photo}
            width={1080}
            height={608}
            eager
            className="screen-enter aspect-[21/9] w-full rounded-card"
          />
        )}
        <p className="mt-4 flex flex-wrap items-center gap-x-2 text-small text-ink-2">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-[var(--tone)]" />
          <span className="font-medium text-ink">{current.base.name}</span>
          <span className="text-ink-3">·</span>
          <span className="hand text-title-sm leading-none">{weekdayName(current.date)}</span>
          <span className="font-num" dir="ltr">
            {shortDate(current.date)}
          </span>
        </p>
        <h2 className="headline mt-1 text-title text-ink">{current.main.title}</h2>
      </div>

      {current.closure && <Notice className="mt-3">{closureText(current.closure)}</Notice>}

      <PlanPanels key={current.date} day={current} />

      <Section title={he.day.naps} icon={Bed} className="mt-10">
        <NapList naps={current.naps} kids={trip.children} asOf={itinerary.start} />
      </Section>

      <Section title={he.day.meals} icon={Utensils} className="mt-10">
        <MealList meals={current.meals} />
      </Section>

      {trip.sample && (
        <p className="mt-8 flex flex-wrap items-center gap-2 text-caption text-ink-3">
          <Chip tone="ghost">{he.sample.data}</Chip>
          {he.sample.dayFooter}
        </p>
      )}
    </>
  );
}
