import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "compact";

const FILLED =
  "bg-primary text-on-primary hover:bg-[color-mix(in_oklab,var(--primary),black_8%)]";

const VARIANTS: Record<Variant, string> = {
  primary: `${FILLED} min-h-14 w-full px-7 text-[17px] font-bold md:w-auto`,
  secondary:
    "min-h-12 border-[1.5px] border-fg bg-transparent px-6 text-base font-semibold text-fg",
  compact: `${FILLED} min-h-11 px-[18px] text-[15px] font-bold`,
};

const pillClass = (variant: Variant) =>
  `inline-flex items-center justify-center gap-2 rounded-full md:whitespace-nowrap focus-visible:outline-3 focus-visible:outline-fg focus-visible:outline-offset-3 active:translate-y-px motion-safe:transition-colors motion-safe:duration-150 ${VARIANTS[variant]}`;

type PillProps = { variant?: Variant; icon?: ReactNode };

const Content = ({
  icon,
  children,
}: {
  icon?: ReactNode;
  children: ReactNode;
}) => (
  <>
    {icon && (
      <span aria-hidden="true" className="inline-flex size-5">
        {icon}
      </span>
    )}
    {children}
  </>
);

export const PillLink = ({
  variant = "primary",
  icon,
  children,
  ...props
}: PillProps & ComponentProps<"a">) => (
  <a className={pillClass(variant)} {...props}>
    <Content icon={icon}>{children}</Content>
  </a>
);

export const PillButton = ({
  variant = "primary",
  icon,
  children,
  type = "button",
  ...props
}: PillProps & ComponentProps<"button">) => (
  <button type={type} className={pillClass(variant)} {...props}>
    <Content icon={icon}>{children}</Content>
  </button>
);
