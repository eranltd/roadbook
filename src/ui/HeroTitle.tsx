type HeroTitleProps = {
  line1: string;
  line2?: string;
  sub?: string;
  eyebrow?: string;
};

/** The page headline: line 1 in ink, line 2 in the brand orange. Always the page's h1, focusable for tab changes. */
export function HeroTitle({ line1, line2, sub, eyebrow }: HeroTitleProps) {
  return (
    <div className="min-w-0">
      {eyebrow && (
        <p className="kicker mb-3 flex items-center gap-2">
          <span aria-hidden="true" className="h-px w-6 bg-brand" />
          {eyebrow}
        </p>
      )}
      <h1 tabIndex={-1} className="headline text-[clamp(2.125rem,8.6vw,3.5rem)] outline-none">
        <span className="block text-balance text-ink">{line1}</span>
        {line2 && <span className="hero-glow mt-1 block text-balance text-brand">{line2}</span>}
      </h1>
      {sub && <p className="spaced mt-4 max-w-[38ch]">{sub}</p>}
    </div>
  );
}
