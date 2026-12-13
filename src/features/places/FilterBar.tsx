import type { ComponentType, SVGProps } from "react";
import { he } from "../../copy/he";
import { PLACE_FILTERS, type PlaceFilter } from "../../domain/places";
import {
  Baby,
  CalendarCheck,
  Check,
  House,
  SquareParking,
  Stroller,
  Swing,
  Toilet,
  Trees,
  Utensils,
} from "../../ui/icons";

const ICONS: Record<PlaceFilter, ComponentType<SVGProps<SVGSVGElement>>> = {
  stroller: Stroller,
  playground: Swing,
  toilets: Toilet,
  changingTable: Baby,
  parking: SquareParking,
  food: Utensils,
  indoor: House,
  outdoor: Trees,
  openSaturday: CalendarCheck,
  openSunday: CalendarCheck,
};

type FilterBarProps = {
  active: readonly PlaceFilter[];
  onToggle: (filter: PlaceFilter) => void;
};

/** Practical filters as toggle chips. Every active filter must hold (AND). A chosen chip fills and shows a tick. */
export function FilterBar({ active, onToggle }: FilterBarProps) {
  return (
    <ul
      aria-label={he.places.filtersLabel}
      className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 py-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0"
    >
      {PLACE_FILTERS.map((filter) => {
        const isOn = active.includes(filter);
        const Icon = ICONS[filter];
        return (
          <li key={filter}>
            <button
              type="button"
              aria-pressed={isOn}
              onClick={() => onToggle(filter)}
              className={`press chip min-h-11 px-3.5 text-small transition-colors duration-200 ${isOn ? "bg-brand text-on-brand" : "bg-surface text-ink-2 shadow-[var(--shadow-card)]"}`}
            >
              <span className="relative grid size-4.5 place-items-center">
                <Icon
                  className={`check-in absolute size-4.5 ${isOn ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}
                  aria-hidden="true"
                />
                <Check
                  className={`check-in absolute size-4.5 ${isOn ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
              </span>
              {he.places.filters[filter]}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
