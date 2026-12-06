import { useId, useState, type ComponentType, type ReactNode, type SVGProps } from "react";
import { he } from "../copy/he";
import { InfoButton } from "./InfoButton";

type PanelProps = {
  title: string;
  sub?: string;
  /** A small icon beside the title, in the action colour. */
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  badge?: ReactNode;
  /** A note behind an (i) button in the header. */
  info?: ReactNode;
  infoLabel?: string;
  /** The card that leads a screen: a larger title and a deeper shadow. */
  featured?: boolean;
  className?: string;
  children: ReactNode;
};

/** A titled card. One level only: what sits inside is rows and text, never another card. */
export function Panel({
  title,
  sub,
  icon: Icon,
  badge,
  info,
  infoLabel = he.info,
  featured = false,
  className = "",
  children,
}: PanelProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const titleId = useId();
  const infoId = useId();

  return (
    <section aria-labelledby={titleId} className={`card ${featured ? "shadow-[var(--shadow-lift)]" : ""} ${className}`}>
      <div className="flex items-start gap-3 px-4 pt-4">
        {Icon && (
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
            <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
          </span>
        )}
        <div className="min-w-0 flex-1 pt-1">
          <h2 id={titleId} className={`headline ${featured ? "text-title-sm" : "text-lead"}`}>
            {title}
          </h2>
          {sub && <p className="mt-1 text-small text-ink-2">{sub}</p>}
        </div>
        {badge && <div className="flex shrink-0 items-center pt-1.5">{badge}</div>}
        {info && (
          <InfoButton
            open={infoOpen}
            onClick={() => setInfoOpen((open) => !open)}
            controls={infoId}
            label={infoLabel}
          />
        )}
      </div>
      {info && infoOpen && (
        <p id={infoId} className="well mx-4 mt-3 px-3.5 py-3 text-small text-ink-2">
          {info}
        </p>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}
