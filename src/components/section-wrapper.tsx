import type { ComponentProps } from "react";

export const SectionWrapper = ({
  className = "",
  children,
  ...props
}: ComponentProps<"section">) => (
  <section className={`py-16 md:py-24 ${className}`} {...props}>
    <div className="mx-auto w-full max-w-6xl px-5 md:px-8">{children}</div>
  </section>
);
