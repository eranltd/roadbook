import type { Meals } from "../../domain/types";

const SLOTS: readonly { key: keyof Meals; label: string }[] = [
  { key: "breakfast", label: "בוקר" },
  { key: "lunch", label: "צהריים" },
  { key: "dinner", label: "ערב" },
];

export function MealList({ meals }: { meals: Meals }) {
  return (
    <dl className="tile mt-2 px-3 py-1">
      {SLOTS.map(({ key, label }) => (
        <div key={key} className="flex items-baseline justify-between gap-3 border-b border-line py-3 last:border-b-0">
          <dt className="text-small text-ink-3">{label}</dt>
          <dd className="text-end text-small text-ink">{meals[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
