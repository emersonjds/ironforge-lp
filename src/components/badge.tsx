const LABEL = { live: "No ar", soon: "Em breve" } as const;

export const Badge = ({
  status,
  onDark = false,
}: {
  status: keyof typeof LABEL;
  onDark?: boolean;
}) => (
  <span
    className={`inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1 font-semibold text-xs ${
      status === "live"
        ? "bg-forest text-white"
        : onDark
          ? "border border-lime border-dashed text-lime"
          : "border border-forest border-dashed text-forest"
    }`}
  >
    {LABEL[status]}
  </span>
);
