import type { ReactNode } from "react";

const HEAT_COLORS = [
  "bg-[#e3ece7]",
  "bg-[#86af99]",
  "bg-[#3f7a5c]",
  "bg-[#1b4332]",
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
      className={`mockup-${kind} ${kind === "app" ? "bg-[#f3f9f5]" : "bg-[#f4f7f5]"} text-[#01160e] leading-tight`}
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
