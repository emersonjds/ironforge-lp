import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";

export const BentoHeading = ({
  id,
  eyebrow,
  lead,
  children,
}: {
  id: string;
  eyebrow: string;
  lead?: string;
  children: ReactNode;
}) => (
  <Reveal>
    <div className="mb-10 max-w-4xl md:mb-14">
      <p className="bento-eyebrow">{eyebrow}</p>
      <h2 id={id} className="bento-display mt-4 text-balance text-bento-h2">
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
