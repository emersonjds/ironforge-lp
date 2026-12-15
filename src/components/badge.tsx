const LABEL = { live: "No ar", soon: "Em breve" } as const;

export const Badge = ({ status }: { status: keyof typeof LABEL }) => (
  <span
    className={`inline-flex w-fit items-center rounded-full px-3 py-1 font-semibold text-xs ${
      status === "live"
        ? "bg-forest text-white"
        : "border border-forest border-dashed text-forest"
    }`}
  >
    {LABEL[status]}
  </span>
);
