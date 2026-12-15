import type { ComponentProps } from "react";

const THEME_CLASS = {
  light: "bg-paper text-gray-900",
  dark: "bg-ink text-white",
  forest: "bg-forest text-white",
  lime: "bg-lime text-ink",
  mint: "bg-mint text-ink",
} as const;

export const SectionWrapper = ({
  theme = "light",
  className = "",
  children,
  ...props
}: ComponentProps<"section"> & { theme?: keyof typeof THEME_CLASS }) => (
  <section
    data-theme={theme}
    className={`py-[clamp(4rem,3rem+6vw,9rem)] ${THEME_CLASS[theme]} ${className}`}
    {...props}
  >
    <div className="mx-auto w-full max-w-7xl px-5 md:px-8">{children}</div>
  </section>
);
