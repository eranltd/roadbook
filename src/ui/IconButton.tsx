import type { ReactNode } from "react";

export function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="press grid size-11 place-items-center rounded-full bg-surface-2 text-ink-2 transition-colors duration-200 hover:text-ink"
    >
      {children}
    </button>
  );
}
