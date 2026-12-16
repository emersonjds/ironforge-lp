import type { ReactNode } from "react";
import {
  COACH_CTA,
  COACH_CTA_SUBLABEL,
  COACH_HREF,
  STUDENT_CTA,
  STUDENT_CTA_SUBLABEL,
  STUDENT_HREF,
} from "@/content/cta";
import { DeviceMobileFilled } from "./icons/tabler";

const VARIANT_CLASS = {
  primary:
    "cta-primary min-h-14 rounded-[2px] bg-primary px-7 font-display text-on-primary text-xl uppercase tracking-[0.03em] transition-[background-color,transform] duration-150 ease-snap hover:-translate-y-0.5 hover:bg-primary-hover active:translate-y-px active:scale-[0.98]",
  secondary:
    "min-h-11 px-1 font-semibold text-base underline decoration-2 underline-offset-8",
  compact:
    "min-h-11 rounded-[2px] bg-primary px-4 font-display text-base text-on-primary uppercase tracking-[0.03em] hover:bg-primary-hover",
  ghost:
    "min-h-14 rounded-[2px] border-2 border-fg px-7 font-display text-fg text-xl uppercase tracking-[0.03em] transition-[background-color,transform] duration-150 ease-snap hover:-translate-y-0.5 hover:bg-fg/10 active:translate-y-px active:scale-[0.98]",
  outline:
    "min-h-11 rounded-[2px] border-2 border-primary px-4 font-display text-base text-fg uppercase tracking-[0.03em] hover:bg-primary hover:text-on-primary",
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

const Choice = ({
  sublabel,
  children,
}: {
  sublabel?: string;
  children: ReactNode;
}) => (
  <div className="grid gap-2">
    {children}
    {sublabel ? (
      <p className="text-center text-sm text-subtle">{sublabel}</p>
    ) : null}
  </div>
);

export const DualCta = ({ compact = false }: { compact?: boolean }) => (
  <>
    <Choice sublabel={compact ? undefined : COACH_CTA_SUBLABEL}>
      <CtaLink href={COACH_HREF} variant={compact ? "compact" : "primary"}>
        {COACH_CTA}
      </CtaLink>
    </Choice>
    <Choice sublabel={compact ? undefined : STUDENT_CTA_SUBLABEL}>
      <CtaLink href={STUDENT_HREF} variant={compact ? "outline" : "ghost"}>
        <DeviceMobileFilled />
        {STUDENT_CTA}
      </CtaLink>
    </Choice>
  </>
);
