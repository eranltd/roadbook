import type { ReactNode } from "react";

export function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full border border-line-2 bg-surface-2/80 text-ink-2 transition duration-500 hover:border-line-3 hover:text-ink"
    >
      {children}
    </button>
  );
}
