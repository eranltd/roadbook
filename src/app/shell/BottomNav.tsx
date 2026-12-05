import { TABS, type TabId } from "../routing";
import { TabIcon } from "./TabIcon";

const TAB_LABEL: Record<TabId, string> = {
  route: "מסלול",
  day: "יום",
  places: "מקומות",
  more: "עוד",
};

export function BottomNav({ current, links }: { current: TabId; links: Record<TabId, string> }) {
  return (
    <nav
      aria-label="ניווט ראשי"
      className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-line-2 bg-bg/90 backdrop-blur-xl"
    >
      <ul className="grid grid-cols-4">
        {TABS.map((tab) => {
          const active = tab === current;
          return (
            <li key={tab}>
              <a
                href={links[tab]}
                aria-current={active ? "page" : undefined}
                className={`relative flex min-h-[60px] flex-col items-center justify-center gap-1 ${active ? "text-brand" : "text-ink-3"}`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-5 top-0 h-0.5 rounded-b-full bg-brand shadow-[0_0_14px_var(--brand)]"
                  />
                )}
                <TabIcon tab={tab} active={active} />
                <span className="font-display text-caption leading-none font-bold">{TAB_LABEL[tab]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
