import type { ReactNode } from "react";
import { TriangleAlert } from "./icons";

type NoticeProps = {
  /** A full-width strip under the header, instead of a box in the content. */
  bar?: boolean;
  role?: "status";
  className?: string;
  children: ReactNode;
};

/** A warning the family should not miss: closed shops, no network. */
export function Notice({ bar = false, role, className = "", children }: NoticeProps) {
  if (bar) {
    return (
      <p role={role} className={`bg-warn/14 px-4 py-2 text-center text-small font-medium text-ink ${className}`}>
        {children}
      </p>
    );
  }
  return (
    <p
      role={role}
      className={`flex items-start gap-2.5 rounded-tile bg-warn/12 px-3.5 py-3 text-small text-ink ${className}`}
    >
      <TriangleAlert className="mt-0.5 size-4.5 shrink-0 text-warn" strokeWidth={2} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
