import type { ReactNode } from "react";

export type ChipTone = "neutral" | "people" | "ghost";

const TONE_CLASS: Record<ChipTone, string> = {
  neutral: "bg-surface-2 text-ink-2",
  /** Family recommendations. */
  people: "bg-people/12 text-people",
  /** Sample data and unverified notes. */
  ghost: "border border-dashed border-line-3 text-ink-3",
};

export function Chip({ tone = "neutral", children }: { tone?: ChipTone; children: ReactNode }) {
  return <span className={`chip ${TONE_CLASS[tone]}`}>{children}</span>;
}
