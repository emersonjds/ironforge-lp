import type { ReactNode } from "react";

const VARIANT_CLASS = {
  primary: "bg-brand-500 text-white hover:bg-brand-600",
  secondary:
    "border border-brand-500 bg-white text-brand-500 hover:bg-brand-50",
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
    className={`inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 text-center font-semibold text-base transition-colors duration-150 ${VARIANT_CLASS[variant]}`}
  >
    {children}
  </a>
);
