import type { ReactNode } from "react";

export type ChipTone = "neutral" | "people" | "ghost";

const TONE_CLASS: Record<ChipTone, string> = {
  neutral: "border-line-2 bg-surface-2 text-ink-2",
  /** Family recommendations. */
  people: "border-people/50 bg-people/10 text-people",
  /** Sample data and unverified notes. */
  ghost: "border-dashed border-line-3 bg-transparent text-ink-3",
};

export function Chip({ tone = "neutral", children }: { tone?: ChipTone; children: ReactNode }) {
  return <span className={`chip ${TONE_CLASS[tone]}`}>{children}</span>;
}
