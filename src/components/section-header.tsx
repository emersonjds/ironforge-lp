import { Fragment } from "react";

export const SectionHeader = ({
  id,
  title,
  lead,
}: {
  id: string;
  title: string;
  lead?: string;
}) => (
  <div className="mb-10 max-w-6xl md:mb-14">
    <h2
      id={id}
      className="text-balance font-display text-(--heading) text-h2 uppercase tracking-[0.01em]"
    >
      {title.split(/(?<=\.)\s+/).map((sentence, index) => (
        <Fragment key={sentence}>
          {index > 0 ? " " : null}
          <span className="block">{sentence}</span>
        </Fragment>
      ))}
    </h2>
    {lead ? (
      <p className="mt-5 max-w-[62ch] text-pretty text-(--muted) text-lead">
        {lead}
      </p>
    ) : null}
  </div>
);
