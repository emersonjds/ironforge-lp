import type { ReactNode } from "react";

const HEAT_COLORS = [
  "bg-(--mock-card)",
  "bg-(--mock-chart-4)",
  "bg-(--mock-chart-2)",
  "bg-(--mock-primary)",
];

export const Mockup = ({
  label,
  kind,
  children,
}: {
  label: string;
  kind: "panel" | "app";
  children: ReactNode;
}) => (
  <div role="img" aria-label={label} className="mockup h-full">
    <div
      aria-hidden="true"
      className={`mockup-${kind} ${kind === "app" ? "bg-(--mock-bg)" : "bg-(--mock-bg)"} text-(--mock-text) leading-tight`}
    >
      {children}
    </div>
  </div>
);

export const Heatmap = ({ levels }: { levels: string }) => (
  <div className="grid grid-cols-7 gap-[0.3em]">
    {[...levels].map((level, index) => (
      <span
        // biome-ignore lint/suspicious/noArrayIndexKey: fixed decorative grid
        key={index}
        className={`aspect-square rounded-[0.25em] ${HEAT_COLORS[Number(level)]}`}
      />
    ))}
  </div>
);
