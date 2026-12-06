import { he } from "../../copy/he";
import type { Meals } from "../../domain/types";

const SLOTS = ["breakfast", "lunch", "dinner"] as const satisfies readonly (keyof Meals)[];

export function MealList({ meals }: { meals: Meals }) {
  return (
    <dl className="card mt-3 divide-y divide-line px-4">
      {SLOTS.map((key) => (
        <div key={key} className="flex items-baseline justify-between gap-4 py-3.5">
          <dt className="shrink-0 text-small text-ink-3">{he.day.meal[key]}</dt>
          <dd className="text-end text-small text-ink">{meals[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
