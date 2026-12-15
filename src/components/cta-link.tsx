import type { ReactNode } from "react";

const VARIANT_CLASS = {
  primary:
    "cta-primary min-h-14 rounded-[14px] bg-lime px-7 font-display text-ink text-xl uppercase tracking-[0.03em] transition-[background-color,transform] duration-150 ease-snap hover:-translate-y-0.5 hover:bg-lime-hover active:translate-y-px active:scale-[0.98]",
  secondary:
    "min-h-11 px-1 font-semibold text-base underline decoration-2 underline-offset-8",
  compact:
    "min-h-11 rounded-[10px] bg-lime px-4 font-display text-base text-ink uppercase tracking-[0.03em] hover:bg-lime-hover",
  outline:
    "min-h-11 rounded-[10px] border-2 border-lime px-4 font-display text-base text-white uppercase tracking-[0.03em] hover:bg-lime hover:text-ink",
} as const;

export const CtaLink = ({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: keyof typeof VARIANT_CLASS;
  children: ReactNode;
}) => (
  <a
    href={href}
    className={`inline-flex items-center justify-center gap-3 text-center ${VARIANT_CLASS[variant]}`}
  >
    {children}
    {variant === "primary" ? (
      <span aria-hidden="true" className="cta-arrow">
        →
      </span>
    ) : null}
  </a>
);
