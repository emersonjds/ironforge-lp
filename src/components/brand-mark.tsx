export const IronForgeMark = ({ size = 28 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 170 88"
    width={Math.round((size * 170) / 88)}
    height={size}
    className="brand-mark shrink-0"
  >
    <polygon points="0,88 27,88 55,0 28,0" fill="currentColor" />
    <polygon
      points="44,88 72,0 170,0 162,25 90,25 86.5,36 140,36 132,61 78.6,61 70,88"
      fill="currentColor"
    />
  </svg>
);

export const BrandLink = () => (
  <a
    href="#topo"
    aria-label="IronForge, início"
    className="inline-flex min-h-11 min-w-11 items-center gap-2 font-bold text-[18px] text-fg"
  >
    <IronForgeMark size={22} />
    <span className="hidden min-[340px]:inline">IronForge</span>
  </a>
);

export const BigWordmark = () => (
  <p
    aria-hidden="true"
    className="flex items-center gap-[0.12em] font-extrabold text-[clamp(64px,19vw,280px)] text-fg leading-[.8] tracking-[-0.04em]"
  >
    <span className="inline-flex h-[0.62em] [&>svg]:h-full [&>svg]:w-auto">
      <IronForgeMark size={48} />
    </span>
    IronForge
  </p>
);
