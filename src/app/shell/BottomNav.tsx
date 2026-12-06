import type { ComponentType, SVGProps } from "react";
import { he } from "../../copy/he";
import { Bed, CalendarDays, Ellipsis, MapPin, Route } from "../../ui/icons";
import { TABS, type TabId } from "../routing";

const ICONS: Record<TabId, ComponentType<SVGProps<SVGSVGElement>>> = {
  route: Route,
  stays: Bed,
  day: CalendarDays,
  places: MapPin,
  more: Ellipsis,
};

export function BottomNav({ current, links }: { current: TabId; links: Record<TabId, string> }) {
  return (
    <nav
      aria-label={he.nav.label}
      className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/92 backdrop-blur-lg"
    >
      <ul className="mx-auto grid max-w-xl grid-cols-5">
        {TABS.map((tab) => {
          const active = tab === current;
          const Icon = ICONS[tab];
          return (
            <li key={tab}>
              <a
                href={links[tab]}
                aria-current={active ? "page" : undefined}
                className={`press flex min-h-16 flex-col items-center justify-center gap-1 transition-colors duration-200 ${active ? "text-brand" : "text-ink-3"}`}
              >
                <span className="relative grid h-8 w-14 place-items-center">
                  <span
                    aria-hidden="true"
                    className={`thumb absolute inset-0 rounded-chip bg-brand-soft ${active ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
                  />
                  <Icon className="relative size-5.5" strokeWidth={active ? 2.2 : 1.9} aria-hidden="true" />
                </span>
                <span className={`text-caption leading-none ${active ? "font-semibold" : "font-medium"}`}>
                  {he.nav.tabs[tab]}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
