import { useEffect, useState, type CSSProperties } from "react";
import { he } from "../../copy/he";
import { useTrip } from "../../app/TripContext";
import { formatUsdPerNight, PRICED_FOR } from "../../data/research/stays";
import { partyText, rangeText } from "../../copy/format";
import { areaStays } from "./lodging";
import { Notice } from "../../ui/Notice";
import { Container } from "../../ui/Container";
import { Check } from "../../ui/icons";
import { Segmented } from "../../ui/Segmented";
import { StaysMap } from "../maps/StaysMap";
import { StayCard } from "./StayCard";

const copy = he.stays;

type StaysScreenProps = {
  /** From the URL; an unknown id falls back to the first area. */
  areaId: string | null;
  onArea: (areaId: string) => void;
};

/** Places to stay per area: a three-column glance, then one card per place with the facts behind it. */
export function StaysScreen({ areaId, onArea }: StaysScreenProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const { entry, party, itinerary } = useTrip();
  const AREAS = entry.areas;
  // Scroll once the highlight has rendered, so the layout it scrolls through is final (WebKit drops a
  // smooth scroll started before a re-render).
  const [scrollTo, setScrollTo] = useState<{ id: string } | null>(null);
  useEffect(() => {
    if (!scrollTo) return;
    const frame = requestAnimationFrame(() =>
      document.getElementById(`stay-${scrollTo.id}`)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      }),
    );
    return () => cancelAnimationFrame(frame);
  }, [scrollTo]);
  const area = AREAS.find((item) => item.id === areaId) ?? AREAS[0];
  if (!area) return null;
  const when = areaStays(AREAS, itinerary.start).find((item) => item.area.id === area.id) ?? {
    checkIn: itinerary.start,
    checkOut: itinerary.start,
  };

  // Scrolls to a place's card and marks it, from the table or a map pin.
  const show = (id: string) => {
    setSelected(id);
    setScrollTo({ id });
  };

  return (
    <Container className="pt-8">
      <header className="text-center">
        <h1 className="headline text-display">{copy.title}</h1>
        <p className="mt-2 text-small text-ink-2">{copy.sub}</p>
      </header>

      <div className="mt-6">
        <Segmented
          label={copy.area}
          value={area.id}
          onChange={(next) => {
            setSelected(null);
            onArea(next);
          }}
          options={AREAS.map((item) => ({ value: item.id, label: item.name.split(" (")[0] ?? item.name }))}
        />
      </div>

      {area.stays.some((stay) => stay.price) &&
        (party.adults !== PRICED_FOR.adults || party.childAges.length !== PRICED_FOR.children) && (
          <Notice className="mt-4">
            {copy.pricedFor(
              he.picker.summary(PRICED_FOR.adults, PRICED_FOR.children),
              partyText(party.adults, party.childAges),
            )}
          </Notice>
        )}

      <div key={`heading-${area.id}`}>
        <h2 className="hand ink-reveal mt-6 text-center text-script">
          {area.name.split(" (")[0]} · {copy.nights(area.nights)}
        </h2>
        <p className="mt-1 text-center text-small text-ink-2" data-testid="area-dates">
          <span className="font-num" dir="ltr">
            {rangeText(when.checkIn, when.checkOut)}
          </span>
          {area.leg &&
            ` · ${copy.leg(area.leg.fromNight, area.leg.fromNight + area.nights - 1, area.leg.total, area.leg.name)}`}
        </p>
      </div>
      {area.note && <Notice className="mt-3">{area.note}</Notice>}

      <div className="card mt-3 overflow-hidden">
        <table className="w-full">
          <caption className="sr-only">{copy.quickLabel(area.name)}</caption>
          <thead>
            <tr className="border-b border-line text-caption text-ink-3">
              <th scope="col" className="px-4 py-2.5 text-start font-medium">
                {copy.cols.name}
              </th>
              <th scope="col" className="px-2 py-2.5 text-start font-medium">
                {copy.cols.price}
              </th>
              <th scope="col" className="px-4 py-2.5 text-start font-medium">
                {copy.cols.best}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {area.stays.map((stay, index) => (
              <tr key={stay.id} className={stay.pick ? "bg-brand-soft" : undefined}>
                <th scope="row" className="px-4 py-3 text-start font-normal">
                  <span className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="font-num mt-px grid size-5 shrink-0 place-items-center rounded-full border border-line-3 text-caption text-ink-2"
                    >
                      {index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => show(stay.id)}
                      className="text-right text-small text-ink underline decoration-line-3 underline-offset-4"
                      dir="ltr"
                    >
                      {stay.name}
                    </button>
                  </span>
                </th>
                <td className="px-2 py-3 text-small whitespace-nowrap text-ink">
                  {stay.price ? (
                    <span className="font-num" dir="ltr">
                      {formatUsdPerNight(stay.price)}
                      {stay.price.estimate && <span className="text-warn">*</span>}
                    </span>
                  ) : (
                    <span className="text-ink-3">{copy.noPrice}</span>
                  )}
                </td>
                <td className="px-4 py-3 text-small text-ink-2">
                  <span className="inline-flex items-center gap-1">
                    {stay.pick && <Check className="size-3.5 text-brand" strokeWidth={2.4} aria-hidden="true" />}
                    {stay.bestFor}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {area.stays.some((stay) => stay.price?.estimate) && (
        <p className="mt-2 text-caption text-ink-3">
          <span className="text-warn">*</span> {copy.estimate}
        </p>
      )}

      <StaysMap key={`map-${area.id}`} area={area} selected={selected} onPick={show} />

      <ol className="mt-6 grid gap-4">
        {area.stays.map((stay, index) => (
          <li key={`${area.id}-${stay.id}`} className="rise" style={{ "--i": index } as CSSProperties}>
            <StayCard stay={stay} highlighted={selected === stay.id} />
          </li>
        ))}
      </ol>

      <p className="mt-8 mb-2 text-caption text-ink-3">{copy.disclaimer}</p>
    </Container>
  );
}
