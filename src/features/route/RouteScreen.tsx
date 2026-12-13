import { hrefFor } from "../../app/routing";
import { useTrip } from "../../app/TripContext";
import { dateRange, partyText, rangeText, weekdayName } from "../../copy/format";
import { areaStays } from "../stays/lodging";
import { he } from "../../copy/he";
import { Container } from "../../ui/Container";
import { RouteMap } from "../maps/RouteMap";
import { ShoppingClosedNotice } from "../shared/ShoppingClosedNotice";

const copy = he.route;

/** The whole route in one table: the order of the areas, the nights in each, and why. */
export function RouteScreen() {
  const { itinerary, entry, party } = useTrip();
  const AREAS = entry.areas;
  const { start, end } = itinerary;
  const { days, rest } = dateRange(start, end);
  const stays = areaStays(AREAS, start);
  const total = AREAS.reduce((sum, area) => sum + area.nights, 0);

  return (
    <Container className="pt-8">
      <header className="text-center">
        <h1 className="headline text-display">{copy.title}</h1>
        <p className="mt-3 text-lead text-ink">
          {days && (
            <>
              <span className="font-num" dir="ltr">
                {days}
              </span>{" "}
            </>
          )}
          {rest}
        </p>
        <p className="mt-1 text-small text-ink-2">{copy.weekdayRange(weekdayName(start), weekdayName(end))}</p>
        <div className="rule mx-auto mt-5 max-w-56" aria-hidden="true">
          <span className="size-1.5 rotate-45 border border-current" />
        </div>
        <p className="mt-4 text-small text-ink-2">{copy.sub(partyText(party.adults, party.childAges))}</p>
      </header>

      <ShoppingClosedNotice />

      <p className="hand ink-reveal mt-8 text-script">{entry.startLine}</p>
      <div className="card mt-3 overflow-hidden">
        <table className="w-full text-start">
          <caption className="sr-only">{copy.tableLabel}</caption>
          <thead>
            <tr className="border-b border-line text-caption text-ink-3">
              <th scope="col" className="px-4 py-2.5 text-start font-medium">
                {copy.cols.area}
              </th>
              <th scope="col" className="px-2 py-2.5 text-center font-medium">
                {copy.cols.nights}
              </th>
              <th scope="col" className="px-4 py-2.5 text-start font-medium">
                {copy.cols.why}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {AREAS.map((area, index) => (
              <tr key={area.id} className="align-top">
                <th scope="row" className="px-4 py-4 text-start font-normal">
                  <span className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="font-num mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-line-3 text-caption text-ink-2"
                    >
                      {index + 1}
                    </span>
                    <a
                      href={hrefFor({ tab: "stays", areaId: area.id })}
                      className="headline text-lead text-ink underline decoration-line-3 underline-offset-4"
                    >
                      {area.name}
                    </a>
                  </span>
                  <span className="mt-1 block ps-8 text-caption font-normal text-ink-3">
                    <span className="font-num" dir="ltr">
                      {rangeText(stays[index]?.checkIn ?? start, stays[index]?.checkOut ?? start)}
                    </span>
                    {area.leg &&
                      ` · ${he.stays.leg(area.leg.fromNight, area.leg.fromNight + area.nights - 1, area.leg.total, area.leg.name)}`}
                  </span>
                </th>
                <td className="px-2 py-4 text-center">
                  <span className="font-num text-title font-semibold leading-none text-brand">{area.nights}</span>
                </td>
                <td className="px-4 py-4 text-small text-ink-2">{area.reason}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-line">
              <td colSpan={3} className="px-4 py-3 text-center text-small text-ink">
                {copy.total(total)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <RouteMap />

      <a
        href={hrefFor({ tab: "stays", areaId: null })}
        className="press mt-6 flex min-h-12 items-center justify-center rounded-chip bg-brand px-5 text-body font-semibold text-on-brand"
      >
        {copy.toStays}
      </a>

      <p className="mt-8 mb-2 text-center text-caption text-ink-3">{copy.note}</p>
    </Container>
  );
}
