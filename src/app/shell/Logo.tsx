/** Same mark as the home-screen icon: a white pin on a road, in a teal rounded square. */
export function Logo() {
  return (
    <span
      aria-hidden="true"
      className="grid size-9 shrink-0 place-items-center rounded-[0.8rem] bg-brand text-on-brand"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 15.5s4.5-3.8 4.5-7.3a4.5 4.5 0 1 0-9 0c0 3.5 4.5 7.3 4.5 7.3Z" />
        <circle cx="12" cy="8.2" r="1.4" fill="currentColor" stroke="none" />
        <path d="M5 20.5c2.5-1.6 4.8-1.6 7 0s4.5 1.6 7 0" />
      </svg>
    </span>
  );
}

export function Wordmark() {
  return <span className="text-title-sm leading-none font-semibold tracking-[-0.01em] text-ink">Roadbook</span>;
}
