import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";

export const EstudioHeading = ({
  id,
  lead,
  children,
}: {
  id: string;
  lead?: string;
  children: ReactNode;
}) => (
  <Reveal>
    <div className="mb-10 max-w-4xl md:mb-14">
      <h2
        id={id}
        className="text-balance font-serif text-estudio-h2 text-forest"
      >
        {children}
      </h2>
      {lead ? (
        <p className="mt-5 max-w-[62ch] text-pretty text-(--muted) text-lead">
          {lead}
        </p>
      ) : null}
    </div>
  </Reveal>
);
