import type { ReactNode } from "react";

/** The app column: phone width, centred on a larger screen. */
export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-xl px-4 ${className}`}>{children}</div>;
}
