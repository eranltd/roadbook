import { he } from "../../copy/he";
import type { Meals } from "../../domain/types";

const SLOTS = ["breakfast", "lunch", "dinner"] as const satisfies readonly (keyof Meals)[];

export function MealList({ meals }: { meals: Meals }) {
  return (
    <dl className="tile mt-2 px-3 py-1">
      {SLOTS.map((key) => (
        <div key={key} className="flex items-baseline justify-between gap-3 border-b border-line py-3 last:border-b-0">
          <dt className="text-small text-ink-3">{he.day.meal[key]}</dt>
          <dd className="text-end text-small text-ink">{meals[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
