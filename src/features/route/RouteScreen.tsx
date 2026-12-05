import { useTrip } from "../../app/TripContext";
import { shoppingDaysClosed } from "../../domain/itinerary";
import { shortDate } from "../../lib/dates";
import { Container } from "../../ui/Container";
import { HeroTitle } from "../../ui/HeroTitle";
import { Notice } from "../../ui/Notice";
import { StatTile } from "../../ui/StatTile";
import { DayList } from "./DayList";
import { TripCard } from "./TripCard";

export function RouteScreen() {
  const { trip, itinerary } = useTrip();
  const shoppingClosed = shoppingDaysClosed(itinerary);

  return (
    <Container className="pt-6">
      <HeroTitle
        eyebrow="משפחות ישראליות · אירופה בנהיגה"
        line1="החבר לדרך"
        line2="שמכיר את המקום"
        sub="המלצה עם שם. תוכנית ליום, לגשם, ולשנת הצהריים."
      />

      <div className="mt-6">
        <TripCard />
      </div>

      {shoppingClosed.length > 0 && (
        <Notice className="mt-3">
          יום הקניות יוצא ביום שהחנויות סגורות ({shoppingClosed.map((day) => shortDate(day.date)).join(", ")}).
        </Notice>
      )}

      <div className="mt-3 grid grid-cols-3 gap-2">
        <StatTile label="ימים" value={String(itinerary.days.length)} />
        <StatTile label="בסיסים" value={String(trip.bases.length)} />
        <StatTile label="ילדים" value={String(trip.children.length)} />
      </div>

      <section className="mt-16" aria-labelledby="days-title">
        <h2 id="days-title" className="headline text-title">
          הימים
        </h2>
        <p className="mt-1.5 text-small leading-snug text-ink-2">עיקרית בכל שורה. ביום עצמו יש גם חלופה וגשם.</p>
        <DayList />
      </section>

      {trip.sample && (
        <p className="mt-6 mb-2 text-caption leading-relaxed text-ink-3">
          נתוני דוגמה · לא משפחה אמיתית. הבינה מסדרת. היא לא ממציאה.
        </p>
      )}
    </Container>
  );
}
