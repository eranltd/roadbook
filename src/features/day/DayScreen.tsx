import { useTrip } from "../../app/TripContext";
import { clampDayIndex } from "../../domain/itinerary";
import { he } from "../../copy/he";
import { Container } from "../../ui/Container";
import { SectionTitle } from "../../ui/SectionTitle";
import { ChapterScreen } from "./ChapterScreen";

/** The Days tab: each day as a chapter. */
export function DayScreen({ day }: { day: number }) {
  const { itinerary } = useTrip();
  const index = clampDayIndex(day, itinerary);
  if (!itinerary.days[index]) return null; // a trip with no days; validateTrip reports it

  return (
    <Container className="pt-5">
      <SectionTitle as="h1" title={he.day.title} size="lg" sub={he.day.sub} />
      <ChapterScreen index={index} />
    </Container>
  );
}
