import { useTrip } from "../../app/TripContext";
import { he } from "../../copy/he";
import { shortDates } from "../../copy/format";
import { shoppingDaysClosed } from "../../domain/itinerary";
import { Notice } from "../../ui/Notice";

/** Warns when a day that needs open shops falls on a closure. Nothing when every shopping day is fine. */
export function ShoppingClosedNotice() {
  const { itinerary } = useTrip();
  const closed = shoppingDaysClosed(itinerary);
  if (closed.length === 0) return null;

  return <Notice className="mt-3">{he.shopping.closedOnShoppingDay(shortDates(closed.map((day) => day.date)))}</Notice>;
}
