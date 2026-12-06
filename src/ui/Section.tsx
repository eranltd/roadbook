import { useId, type ComponentType, type ReactNode, type SVGProps } from "react";

type SectionProps = {
  title: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  /** Inside a card, or straight on the page. */
  framed?: boolean;
  className?: string;
  children: ReactNode;
};

/** A titled block within a screen. */
export function Section({ title, icon: Icon, framed = false, className = "", children }: SectionProps) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={`${framed ? "card p-4" : ""} ${className}`}>
      <h2 id={titleId} className="headline flex items-center gap-2 text-lead">
        {Icon && <Icon className="size-5 text-brand" strokeWidth={2} aria-hidden="true" />}
        {title}
      </h2>
      {children}
    </section>
  );
}
