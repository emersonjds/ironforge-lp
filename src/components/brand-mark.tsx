const BARS = [
  { x: 8.16, height: 12.67 },
  { x: 20.16, height: 20.59 },
  { x: 32.16, height: 28.51 },
];

export const IronForgeMark = ({
  tile = "var(--primary)",
  size = 32,
}: {
  tile?: string;
  size?: number;
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 48 48"
    width={size}
    height={size}
    className="shrink-0 text-on-primary"
  >
    <rect width="48" height="48" rx="13.44" fill={tile} />
    {BARS.map((bar) => (
      <rect
        key={bar.x}
        x={bar.x}
        y={39.84 - bar.height}
        width="7.68"
        height={bar.height}
        rx="1.5"
        fill="currentColor"
      />
    ))}
  </svg>
);

export const BrandLink = ({ tile }: { tile?: string }) => (
  <a
    href="#topo"
    aria-label="IronForge, início"
    className="inline-flex min-h-11 min-w-11 items-center gap-2 font-bold text-[18px] text-fg"
  >
    <IronForgeMark tile={tile} />
    <span className="hidden min-[340px]:inline">IronForge</span>
  </a>
);

export const BigWordmark = ({ tile }: { tile?: string }) => (
  <p
    aria-hidden="true"
    className="flex items-center gap-[0.08em] font-extrabold text-[clamp(64px,19vw,280px)] text-fg leading-[.8] tracking-[-0.04em]"
  >
    <span className="inline-flex size-[0.72em]">
      <IronForgeMark tile={tile} size={48} />
    </span>
    IronForge
  </p>
);
