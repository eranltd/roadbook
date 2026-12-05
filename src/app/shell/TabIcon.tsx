import type { ReactNode } from "react";
import type { TabId } from "../routing";

const PATHS: Record<TabId, ReactNode> = {
  route: (
    <>
      <path d="M4 17c2.4-4.6 3.6-5 5.8-1.4 1.7 2.8 2.6 3.4 4.6-.4L20 6" />
      <circle cx="4" cy="17" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="20" cy="6" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  day: (
    <>
      <rect x="4" y="5.5" width="16" height="14" rx="2.5" />
      <path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5" />
      <circle cx="12" cy="14.5" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  places: (
    <>
      <path d="M12 21s6-5.1 6-10a6 6 0 1 0-12 0c0 4.9 6 10 6 10Z" />
      <circle cx="12" cy="11" r="1.8" />
    </>
  ),
  more: (
    <>
      <circle cx="6" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="18" cy="12" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
};

export function TabIcon({ tab, active }: { tab: TabId; active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`size-[22px] ${active ? "drop-shadow-[0_0_8px_var(--brand-glow)]" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[tab]}
    </svg>
  );
}
