import { useId, useState, type ReactNode } from "react";
import { he } from "../copy/he";
import { InfoButton } from "./InfoButton";
import { SectionTitle } from "./SectionTitle";

type PanelProps = {
  title: string;
  eyebrow?: string;
  sub?: string;
  badge?: ReactNode;
  /** A note behind an (i) button in the header. */
  info?: ReactNode;
  infoLabel?: string;
  /** The orange-bordered panel that leads a screen. */
  hero?: boolean;
  children: ReactNode;
};

export function Panel({ title, eyebrow, sub, badge, info, infoLabel = he.info, hero = false, children }: PanelProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const titleId = useId();
  const infoId = useId();

  return (
    <section aria-labelledby={titleId} className={`panel ${hero ? "panel-hero" : ""}`}>
      <div className="flex items-start gap-2 border-b border-line px-4 py-3">
        <div className="min-w-0 flex-1">
          <SectionTitle id={titleId} title={title} eyebrow={eyebrow} sub={sub} size={hero ? "md" : "sm"} />
        </div>
        {badge && <div className="flex shrink-0 items-center pt-0.5">{badge}</div>}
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
        <div id={infoId} className="border-b border-line bg-surface-2 px-4 py-3 text-small leading-snug text-ink-2">
          {info}
        </div>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}
