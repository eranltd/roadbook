import type { ReactNode } from "react";

type NoticeProps = {
  /** A full-width strip under the header, instead of a box in the content. */
  bar?: boolean;
  role?: "status";
  className?: string;
  children: ReactNode;
};

const LOOK = {
  box: "rounded-tile border px-3 py-2.5 leading-snug",
  bar: "border-b px-4 py-2 text-center font-semibold",
};

/** A warning the family should not miss: closed shops, no network. */
export function Notice({ bar = false, role, className = "", children }: NoticeProps) {
  return (
    <p
      role={role}
      className={`border-warn/40 bg-warn/10 text-small text-warn ${bar ? LOOK.bar : LOOK.box} ${className}`}
    >
      {children}
    </p>
  );
}
