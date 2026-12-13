import { he } from "../../copy/he";
import { formatUsdPerNight, type Amenity, type AmenityState, type StayOption } from "../../data/research/stays";
import { Check, CircleQuestionMark } from "../../ui/icons";
import { NavButtons } from "../shared/NavButtons";

const copy = he.stays;
const AMENITIES: readonly Amenity[] = ["breakfast", "kitchen", "pool", "parking", "familyRoom"];

const STATE_LOOK: Record<AmenityState["state"], string> = {
  yes: "bg-brand-soft text-brand",
  paid: "border border-line-3 text-ink-2",
  no: "text-ink-3 line-through decoration-ink-3/60",
  unlisted: "border border-dashed border-line-3 text-ink-3",
};

/** 2643, "EUR" -> "€2,643" */
function formatMoney(amount: number, currency: "USD" | "EUR"): string {
  return `${currency === "EUR" ? "€" : "$"}${amount.toLocaleString("en-US")}`;
}

/** "2026-12-05" -> "5.12.2026" */
export function dayMonthYear(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day}.${month}.${year}`;
}

function AmenityChip({ amenity, value }: { amenity: Amenity; value: AmenityState }) {
  return (
    <li className={`chip ${STATE_LOOK[value.state]}`}>
      {value.state === "yes" && <Check className="size-3.5" strokeWidth={2.4} aria-hidden="true" />}
      {value.state === "unlisted" && <CircleQuestionMark className="size-3.5" aria-hidden="true" />}
      {value.state === "paid" && <span aria-hidden="true">€</span>}
      {copy.amenity[amenity]}
      <span className="sr-only">: {copy.state[value.state]}</span>
    </li>
  );
}

/** One place to stay: verdict first, then price with its source, what is included, distance, kid fit. */
export function StayCard({ stay, highlighted = false }: { stay: StayOption; highlighted?: boolean }) {
  const notes = AMENITIES.filter((amenity) => stay.amenities[amenity].note);

  return (
    <article
      id={`stay-${stay.id}`}
      className={`card scroll-mt-24 p-5 ${stay.pick ? "border-brand/50" : ""} ${highlighted ? "stay-highlight" : ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="headline text-title-sm text-ink" dir="ltr">
            {stay.name}
          </h3>
          <p className="mt-0.5 text-caption text-ink-3">{stay.location}</p>
        </div>
        <span className={`chip shrink-0 ${stay.pick ? "bg-brand text-on-brand" : "bg-surface-2 text-ink-2"}`}>
          {stay.pick && <Check className="size-3.5" strokeWidth={2.4} aria-hidden="true" />}
          {stay.bestFor}
        </span>
      </div>

      <p className="mt-3 text-body text-ink">{stay.tldr}</p>

      <div className="mt-4 border-t border-line pt-3">
        {stay.price ? (
          <>
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-num text-title font-semibold leading-none text-ink" dir="ltr">
                {formatUsdPerNight(stay.price)}
              </span>
              <span className="text-small text-ink-2">{copy.perNight}</span>
              {stay.price.estimate && <span className="chip border border-warn/50 text-warn">{copy.estimate}</span>}
            </p>
            <p className="mt-1 text-caption text-ink-3">{stay.price.basis}</p>
            {stay.price.original.currency === "EUR" && "rate" in stay.price && (
              <p className="mt-0.5 text-caption text-ink-3">
                {copy.converted(stay.price.rate.usdPerUnit.toFixed(4), dayMonthYear(stay.price.rate.date))}
              </p>
            )}
            {stay.price.alsoQuoted?.map((offer) => (
              <p key={offer.label} className="mt-1 text-small text-ink">
                {copy.alsoQuoted(formatMoney(offer.amount, stay.price?.original.currency ?? "EUR"), offer.label)}
              </p>
            ))}
            {stay.price.extraNote && <p className="mt-1 text-caption text-ink-3">{stay.price.extraNote}</p>}
            {stay.price.sourceUrl ? (
              <a
                href={stay.price.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-0.5 inline-block text-caption text-ink-3 underline decoration-line-3 underline-offset-2"
              >
                {copy.checked(stay.price.source, dayMonthYear(stay.price.checked))}
              </a>
            ) : (
              <p className="mt-0.5 text-caption text-ink-3">
                {copy.checked(stay.price.source, dayMonthYear(stay.price.checked))}
              </p>
            )}
          </>
        ) : (
          <>
            <p className="text-lead text-ink-2">{copy.noPrice}</p>
            <p className="mt-1 text-caption text-ink-3">{stay.noPrice}</p>
          </>
        )}
      </div>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={copy.details}>
        {AMENITIES.map((amenity) => (
          <AmenityChip key={amenity} amenity={amenity} value={stay.amenities[amenity]} />
        ))}
      </ul>

      <dl className="mt-4 grid gap-1.5 text-small">
        <div className="flex gap-2">
          <dt className="w-14 shrink-0 text-ink-3">{copy.distance}</dt>
          <dd className="text-ink">{stay.distance}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-14 shrink-0 text-ink-3">{copy.kids}</dt>
          <dd className="text-ink">{stay.kidFit}</dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
        {notes.length > 0 ? (
          <details className="group min-w-0 text-small">
            <summary className="cursor-pointer text-ink-2 underline decoration-line-3 underline-offset-4">
              {copy.details}
            </summary>
            <ul className="mt-2 grid gap-1 text-ink-2">
              {notes.map((amenity) => (
                <li key={amenity}>
                  <span className="text-ink">{copy.amenity[amenity]}:</span> {stay.amenities[amenity].note}
                </li>
              ))}
            </ul>
          </details>
        ) : (
          <span />
        )}
      </div>
      {stay.coords ? (
        <NavButtons
          to={stay.coords}
          name={stay.name}
          approximate={stay.coords.approximate === true}
          site={stay.url ? { url: stay.url, label: copy.site } : undefined}
        />
      ) : (
        stay.url && (
          <a
            href={stay.url}
            target="_blank"
            rel="noreferrer"
            className="press mt-4 inline-flex min-h-11 items-center rounded-chip px-3 text-small font-medium text-brand underline decoration-line-3 underline-offset-4"
          >
            {copy.site} ↗
          </a>
        )
      )}
    </article>
  );
}
