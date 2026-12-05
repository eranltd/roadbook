import { he } from "../../copy/he";
import { sourcesByKind } from "../../domain/places";
import type { Place } from "../../domain/types";

/** Family quotes first and apart; then pages someone checked; then notes nobody verified. */
export function PlaceSources({ place }: { place: Place }) {
  const { family, lookup, unverified } = sourcesByKind(place);

  return (
    <>
      {family.length > 0 && (
        <div className="mt-3 rounded-tile border border-people/40 bg-people/10 px-3 py-2.5">
          <p className="text-small font-semibold text-people">
            {he.places.recommendedBy(family.map((source) => source.name).join(", "))}
          </p>
          <ul className="mt-1.5 grid gap-1">
            {family.map((source, index) => (
              <li key={index} className="text-small leading-snug text-ink-2">
                {source.name}: {source.quote}
              </li>
            ))}
          </ul>
        </div>
      )}

      {lookup.map((source, index) => (
        <div key={index} className="mt-2 rounded-tile border border-line-2 bg-surface-2 px-3 py-2.5">
          <p className="micro">{he.places.lookupSource}</p>
          <p className="mt-1 text-small leading-snug text-ink-2">
            <a href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
              {source.title}
            </a>
            : {source.note}
          </p>
        </div>
      ))}

      {unverified.map((source, index) => (
        <div key={index} className="mt-2 rounded-tile border border-dashed border-line-3 px-3 py-2.5">
          <p className="micro">{he.places.unverifiedSource}</p>
          <p className="mt-1 text-small leading-snug text-ink-2">{source.note}</p>
        </div>
      ))}
    </>
  );
}
