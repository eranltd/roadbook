import { useTrip } from "../../app/TripContext";
import { clampDayIndex } from "../../domain/itinerary";
import { closureText, shortDate, weekdayName } from "../../copy/format";
import { he } from "../../copy/he";
import { Chip } from "../../ui/Chip";
import { Container } from "../../ui/Container";
import { Notice } from "../../ui/Notice";
import { Section } from "../../ui/Section";
import { SectionTitle } from "../../ui/SectionTitle";
import { DayRail } from "./DayRail";
import { MealList } from "./MealList";
import { NapList } from "./NapList";
import { PlanPanels } from "./PlanPanels";

export function DayScreen({ day }: { day: number }) {
  const { trip, itinerary } = useTrip();
  const index = clampDayIndex(day, itinerary);
  const current = itinerary.days[index];
  if (!current) return null; // a trip with no days; validateTrip reports it

  return (
    <Container className="pt-5">
      <SectionTitle as="h1" eyebrow={current.base.name} title={he.day.title} size="lg" sub={he.day.sub} />

      <DayRail days={itinerary.days} current={index} />

      <p className="mt-4 text-small text-ink-2">
        {weekdayName(current.date)}
        <span className="mx-1.5 text-ink-3">·</span>
        <span className="font-num" dir="ltr">
          {shortDate(current.date)}
        </span>
      </p>
      <h2 className="headline mt-1 text-title text-ink">{current.main.title}</h2>

      {current.closure && <Notice className="mt-3">{closureText(current.closure)}</Notice>}

      <PlanPanels day={current} />

      <Section title={he.day.naps} className="mt-5">
        <NapList naps={current.naps} kids={trip.children} asOf={itinerary.start} />
      </Section>

      <Section title={he.day.meals} className="mt-5">
        <MealList meals={current.meals} />
      </Section>

      {trip.sample && (
        <p className="mt-5 flex flex-wrap items-center gap-2 text-caption text-ink-3">
          <Chip tone="people">{he.sample.data}</Chip>
          {he.sample.dayFooter}
        </p>
      )}
    </Container>
  );
}
