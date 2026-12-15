export const SectionHeader = ({
  id,
  title,
  lead,
}: {
  id: string;
  title: string;
  lead: string;
}) => (
  <div className="mb-10 max-w-2xl md:mb-14">
    <h2
      id={id}
      className="text-balance font-bold text-3xl text-brand-500 tracking-tight md:text-4xl"
    >
      {title}
    </h2>
    <p className="mt-4 text-pretty text-gray-700 text-lg leading-relaxed">
      {lead}
    </p>
  </div>
);
