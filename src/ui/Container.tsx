import type { ReactNode } from "react";

/** The app column: phone width, a wider reading column on a desktop screen (wider still for the header bar). */
export function Container({
  className = "",
  wide = false,
  children,
}: {
  className?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-xl px-4 lg:px-6 ${wide ? "lg:max-w-5xl" : "lg:max-w-3xl"} ${className}`}>
      {children}
    </div>
  );
}
