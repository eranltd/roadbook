import { useId, type ReactNode } from "react";

type SectionProps = {
  title: string;
  /** Inside a hairline panel, or straight on the page. */
  framed?: boolean;
  className?: string;
  children: ReactNode;
};

/** A titled block within a screen, under a small section label. */
export function Section({ title, framed = false, className = "", children }: SectionProps) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={`${framed ? "panel p-4" : ""} ${className}`}>
      <h2 id={titleId} className="section-label">
        {title}
      </h2>
      {children}
    </section>
  );
}
