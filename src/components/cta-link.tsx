import type { ReactNode } from "react";

const VARIANT_CLASS = {
  primary:
    "cta-primary min-h-14 rounded-full bg-primary px-7 font-bold text-on-primary text-[17px] transition-[background-color,transform] duration-150 ease-snap hover:-translate-y-0.5 hover:bg-primary-hover active:translate-y-px active:scale-[0.98]",
  secondary:
    "min-h-11 px-1 font-semibold text-base underline decoration-2 underline-offset-8",
  compact:
    "min-h-11 rounded-full bg-primary px-4 font-bold text-[15px] text-on-primary hover:bg-primary-hover",
  ghost:
    "min-h-14 rounded-full border-2 border-fg px-7 font-semibold text-base text-fg transition-[background-color,transform] duration-150 ease-snap hover:-translate-y-0.5 hover:bg-fg/10 active:translate-y-px active:scale-[0.98]",
  outline:
    "min-h-11 rounded-full border-2 border-primary px-4 font-display text-base text-fg uppercase tracking-[0.03em] hover:bg-primary hover:text-on-primary",
} as const;

export const CtaLink = ({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof VARIANT_CLASS;
  className?: string;
  children: ReactNode;
}) => (
  <a
    href={href}
    className={`inline-flex items-center justify-center gap-3 text-center ${VARIANT_CLASS[variant]} ${className}`}
  >
    {children}
    {variant === "primary" ? (
      <span aria-hidden="true" className="cta-arrow">
        →
      </span>
    ) : null}
  </a>
);
