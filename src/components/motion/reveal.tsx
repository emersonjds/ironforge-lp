import type { CSSProperties, ReactNode } from "react";

export const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => (
  <div
    className={`reveal ${className}`}
    style={{ "--reveal-delay": delay } as CSSProperties}
  >
    {children}
  </div>
);
