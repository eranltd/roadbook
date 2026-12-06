type HeroTitleProps = {
  line1: string;
  line2?: string;
  sub?: string;
};

/** The page headline: line 1 in ink, line 2 in the action teal. Always the page's h1, focusable for tab changes. */
export function HeroTitle({ line1, line2, sub }: HeroTitleProps) {
  return (
    <div className="min-w-0">
      <h1 tabIndex={-1} className="headline text-display outline-none">
        <span className="block text-ink">{line1}</span>
        {line2 && <span className="block text-brand">{line2}</span>}
      </h1>
      {sub && <p className="mt-2 max-w-[34ch] text-body text-ink-2">{sub}</p>}
    </div>
  );
}
