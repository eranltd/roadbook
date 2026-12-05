import { useTrip } from "../../app/TripContext";
import { he } from "../../copy/he";
import { Container } from "../../ui/Container";
import { HeroTitle } from "../../ui/HeroTitle";
import { StatTile } from "../../ui/StatTile";
import { ShoppingClosedNotice } from "../shared/ShoppingClosedNotice";
import { DayList } from "./DayList";
import { TripCard } from "./TripCard";

export function RouteScreen() {
  const { trip, itinerary } = useTrip();

  return (
    <Container className="pt-6">
      <HeroTitle eyebrow={he.route.eyebrow} line1={he.route.line1} line2={he.route.line2} sub={he.route.sub} />

      <div className="mt-6">
        <TripCard />
      </div>

      <ShoppingClosedNotice />

      <div className="mt-3 grid grid-cols-3 gap-2">
        <StatTile label={he.route.stats.days} value={String(itinerary.days.length)} />
        <StatTile label={he.route.stats.bases} value={String(trip.bases.length)} />
        <StatTile label={he.route.stats.children} value={String(trip.children.length)} />
      </div>

      <section className="mt-16" aria-labelledby="days-title">
        <h2 id="days-title" className="headline text-title">
          {he.route.daysTitle}
        </h2>
        <p className="mt-1.5 text-small leading-snug text-ink-2">{he.route.daysSub}</p>
        <DayList />
      </section>

      {trip.sample && <p className="mt-6 mb-2 text-caption leading-relaxed text-ink-3">{he.sample.routeFooter}</p>}
    </Container>
  );
}
