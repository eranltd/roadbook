import { he } from "../../copy/he";
import { PLACE_FILTERS, type PlaceFilter } from "../../domain/places";

type FilterBarProps = {
  active: readonly PlaceFilter[];
  onToggle: (filter: PlaceFilter) => void;
};

/** Practical filters as toggle chips. Every active filter must hold (AND). */
export function FilterBar({ active, onToggle }: FilterBarProps) {
  return (
    <ul aria-label={he.places.filtersLabel} className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4">
      {PLACE_FILTERS.map((filter) => {
        const isOn = active.includes(filter);
        return (
          <li key={filter}>
            <button
              type="button"
              aria-pressed={isOn}
              onClick={() => onToggle(filter)}
              className={`chip min-h-11 ${isOn ? "border-brand bg-brand/10 text-brand" : "border-line-2 bg-surface-2 text-ink-2"}`}
            >
              {he.places.filters[filter]}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
