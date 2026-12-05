/** Same mark as the home-screen icon: an orange pin in a glowing square. */
export function Logo() {
  return (
    <span
      aria-hidden="true"
      className="relative grid size-8 shrink-0 place-items-center rounded-[0.5625rem] border border-brand/60 bg-brand/10 shadow-[0_0_20px_-4px_var(--brand-glow)]"
    >
      <svg
        viewBox="0 0 20 20"
        className="size-[18px]"
        fill="none"
        stroke="var(--brand)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 16.5s4.4-3.7 4.4-7.1a4.4 4.4 0 1 0-8.8 0c0 3.4 4.4 7.1 4.4 7.1Z" />
        <circle cx="10" cy="9.3" r="1.35" fill="var(--brand)" stroke="none" />
      </svg>
    </span>
  );
}

export function Wordmark() {
  return (
    <span className="font-display text-title-sm leading-none font-extrabold tracking-[0.04em] text-ink uppercase">
      road<span className="text-brand">book</span>
    </span>
  );
}
