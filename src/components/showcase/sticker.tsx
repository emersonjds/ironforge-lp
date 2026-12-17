import type { ReactNode } from "react";

export const Sticker = ({
  children,
  rotate = 0,
  soon = false,
  decorative = false,
  className = "",
}: {
  children: ReactNode;
  rotate?: number;
  soon?: boolean;
  decorative?: boolean;
  className?: string;
}) => (
  <span
    data-sticker
    aria-hidden={decorative || undefined}
    style={{ rotate: `${rotate}deg` }}
    className={`inline-block rounded-xl px-3 py-2 font-bold text-sm ${
      soon
        ? "border-[1.5px] border-fg border-dashed bg-white text-fg"
        : "bg-primary text-on-primary"
    } ${className}`}
  >
    {children}
  </span>
);
