import { type ReactNode } from "react";

export function Section({
  children,
  id,
  labelledBy,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  labelledBy?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative isolate overflow-hidden py-20 sm:py-28 lg:py-36 ${className}`}
    >
      {children}
    </section>
  );
}
