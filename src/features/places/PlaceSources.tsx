import { he } from "../../copy/he";
import { sourcesByKind } from "../../domain/places";
import type { Place } from "../../domain/types";
import { BadgeCheck, CircleQuestionMark, HandHeart } from "../../ui/icons";

/**
 * Family quotes first and apart; then pages someone checked; then notes nobody verified. Rows under a divider,
 * not boxes, so the place card stays one card.
 */
export function PlaceSources({ place }: { place: Place }) {
  const { family, lookup, unverified } = sourcesByKind(place);

  return (
    <div className="mt-4 grid gap-3 border-t border-line pt-4">
      {family.length > 0 && (
        <div className="flex gap-2.5">
          <HandHeart className="mt-0.5 size-5 shrink-0 text-people" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-small font-semibold text-people">
              {he.places.recommendedBy(family.map((source) => source.name).join(", "))}
            </p>
            <ul className="mt-1 grid gap-1">
              {family.map((source, index) => (
                <li key={index} className="text-small text-ink-2">
                  {source.name}: <q>{source.quote}</q>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {lookup.map((source, index) => (
        <div key={index} className="flex gap-2.5">
          <BadgeCheck className="mt-0.5 size-5 shrink-0 text-ink-3" aria-hidden="true" />
          <div className="min-w-0">
            <p className="label">{he.places.lookupSource}</p>
            <p className="mt-0.5 text-small text-ink-2">
              <a href={source.url} target="_blank" rel="noreferrer" className="text-brand underline underline-offset-3">
                {source.title}
              </a>
              : {source.note}
            </p>
          </div>
        </div>
      ))}

      {unverified.map((source, index) => (
        <div key={index} className="flex gap-2.5">
          <CircleQuestionMark className="mt-0.5 size-5 shrink-0 text-ink-3" aria-hidden="true" />
          <div className="min-w-0">
            <p className="label">{he.places.unverifiedSource}</p>
            <p className="mt-0.5 text-small text-ink-2">{source.note}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
