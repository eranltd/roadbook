import type { ReactNode } from "react";
import { TABS, type TabId } from "../app/routing";
import type { ThemeName } from "../lib/theme";
import { Container, IconButton } from "./ui";

/** The canvas: faint 24px grid, warm glow, vignette. From stocks-brain Field. */
export function Field() {
  return <div aria-hidden="true" className="backdrop" />;
}

/** Same mark as the home-screen icon: an orange route in a glowing square. */
export function Logo() {
  return (
    <span
      aria-hidden="true"
      className="relative grid size-8 shrink-0 place-items-center rounded-[9px] border border-desk/60 bg-desk/10 shadow-[0_0_20px_-4px_var(--desk-glow)]"
    >
      <svg
        viewBox="0 0 20 20"
        className="size-[18px]"
        fill="none"
        stroke="var(--desk)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 16.5s4.4-3.7 4.4-7.1a4.4 4.4 0 1 0-8.8 0c0 3.4 4.4 7.1 4.4 7.1Z" />
        <circle cx="10" cy="9.3" r="1.35" fill="var(--desk)" stroke="none" />
      </svg>
    </span>
  );
}

export function Wordmark() {
  return (
    <span className="font-display text-[22px] leading-none font-extrabold tracking-[0.04em] uppercase text-ink">
      road<span className="text-desk">book</span>
    </span>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[17px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[17px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

export function Header({ theme, onTheme }: { theme: ThemeName; onTheme: () => void }) {
  const toLight = theme === "dark";
  return (
    <header className="safe-top sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-xl">
      <Container className="flex h-14 items-center gap-2.5">
        <a href="#route" className="flex min-w-0 items-center gap-2.5">
          <Logo />
          <Wordmark />
          <span className="sr-only">למסלול</span>
        </a>
        <span className="chip ms-auto border-dashed border-people/60 text-people">דוגמה</span>
        <IconButton label={toLight ? "מצב בהיר" : "מצב כהה"} onClick={onTheme}>
          {toLight ? <SunIcon /> : <MoonIcon />}
        </IconButton>
      </Container>
    </header>
  );
}

const TAB_LABEL: Record<TabId, string> = {
  route: "מסלול",
  day: "יום",
  places: "מקומות",
  more: "עוד",
};

const ICONS: Record<TabId, ReactNode> = {
  route: (
    <>
      <path d="M4 17c2.4-4.6 3.6-5 5.8-1.4 1.7 2.8 2.6 3.4 4.6-.4L20 6" />
      <circle cx="4" cy="17" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="20" cy="6" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  day: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3.5v1.8M12 18.7v1.8M4.8 4.8l1.3 1.3M17.9 17.9l1.3 1.3M3.5 12h1.8M18.7 12h1.8M4.8 19.2l1.3-1.3M17.9 6.1l1.3-1.3" />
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

export function BottomNav({ current, links }: { current: TabId; links: Record<TabId, string> }) {
  return (
    <nav
      aria-label="ניווט ראשי"
      className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-line-2 bg-bg/90 backdrop-blur-xl"
    >
      <ul className="grid grid-cols-4">
        {TABS.map((id) => {
          const on = current === id;
          return (
            <li key={id}>
              <a
                href={links[id]}
                aria-current={on ? "page" : undefined}
                className={`relative flex min-h-[60px] flex-col items-center justify-center gap-1 ${on ? "text-desk" : "text-ink-3"}`}
              >
                {on && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-5 top-0 h-[2px] rounded-b-full bg-desk shadow-[0_0_14px_var(--desk)]"
                  />
                )}
                <svg
                  viewBox="0 0 24 24"
                  className={`size-[22px] ${on ? "drop-shadow-[0_0_8px_var(--desk-glow)]" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {ICONS[id]}
                </svg>
                <span className="font-display text-[13px] leading-none font-bold">{TAB_LABEL[id]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
