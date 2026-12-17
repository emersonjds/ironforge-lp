const BADGES = [
  { label: "Baixar na App Store", src: "/badges/app-store.svg", width: 132 },
  {
    label: "Disponível no Google Play",
    src: "/badges/google-play.webp",
    width: 148,
  },
];

export const StoreBadges = () => (
  <div className="flex flex-col gap-3">
    <div className="flex flex-wrap gap-3">
      {BADGES.map((badge) => (
        <a
          key={badge.src}
          // biome-ignore lint/a11y/useValidAnchor: store URLs do not exist yet (P-STORE)
          href="#"
          aria-label={badge.label}
          className="inline-flex rounded-lg focus-visible:outline-3 focus-visible:outline-fg focus-visible:outline-offset-3"
        >
          {/* biome-ignore lint/performance/noImgElement: static export, badge files are committed */}
          <img src={badge.src} alt="" width={badge.width} height={44} />
        </a>
      ))}
    </div>
    <p className="text-[13px] text-fg tabular-nums">
      ★ 4,8 na App Store · ★ 4,7 no Google Play
    </p>
  </div>
);
