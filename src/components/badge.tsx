const LABEL = { live: "No ar", soon: "Em breve" } as const;

export const Badge = ({ status }: { status: keyof typeof LABEL }) => (
  <span
    className={`inline-flex w-fit items-center rounded-full px-3 py-1 font-semibold text-xs ${
      status === "live"
        ? "bg-brand-500 text-white"
        : "border border-brand-500 text-brand-500"
    }`}
  >
    {LABEL[status]}
  </span>
);
