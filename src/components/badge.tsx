const LABEL = { live: "No ar", soon: "Em breve" } as const;

export const Badge = ({
  status,
  onDark = false,
}: {
  status: keyof typeof LABEL;
  onDark?: boolean;
}) => (
  <span
    className={`inline-flex w-fit shrink-0 items-center rounded-[2px] px-3 py-1 font-semibold text-xs ${
      status === "live"
        ? "bg-primary text-on-primary"
        : onDark
          ? "border border-primary border-dashed text-primary"
          : "border border-primary border-dashed text-primary"
    }`}
  >
    {LABEL[status]}
  </span>
);
