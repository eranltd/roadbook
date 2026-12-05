import { useTrip } from "../../app/TripContext";
import { he } from "../../copy/he";
import { Container } from "../../ui/Container";
import { HeroTitle } from "../../ui/HeroTitle";
import { ShoppingClosedNotice } from "../shared/ShoppingClosedNotice";
import { DayList } from "./DayList";
import { RouteRibbon } from "./RouteRibbon";
import { TripCard } from "./TripCard";

export function RouteScreen() {
  const { trip } = useTrip();

  return (
    <Container className="pt-6">
      <HeroTitle line1={he.route.line1} line2={he.route.line2} sub={he.route.sub} />

      <div className="mt-6">
        <TripCard />
      </div>
      <ShoppingClosedNotice />

      <section className="mt-12" aria-labelledby="ribbon-title">
        <h2 id="ribbon-title" className="headline text-title">
          {he.route.ribbonTitle}
        </h2>
        <p className="mt-1 text-small text-ink-2">{he.route.ribbonSub}</p>
        <RouteRibbon />
      </section>

      <section className="mt-12" aria-labelledby="days-title">
        <h2 id="days-title" className="headline text-title">
          {he.route.daysTitle}
        </h2>
        <p className="mt-1 text-small text-ink-2">{he.route.daysSub}</p>
        <DayList />
      </section>

      {trip.sample && <p className="mt-8 mb-2 text-caption text-ink-3">{he.sample.routeFooter}</p>}
    </Container>
  );
}
