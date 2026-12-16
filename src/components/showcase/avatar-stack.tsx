const DEFAULT_AVATARS = [1, 2, 3, 4, 5].map(
  (index) => `/photos/avatars/avatar-${index}.webp`,
);

export const AvatarStack = ({
  avatars = DEFAULT_AVATARS,
  label = "+200 alunos no piloto",
}: {
  avatars?: string[];
  label?: string;
}) => (
  <div className="flex items-center gap-3">
    <div className="flex">
      {avatars.map((src) => (
        // biome-ignore lint/performance/noImgElement: static export, avatars are committed webp
        <img
          key={src}
          src={src}
          alt=""
          width={40}
          height={40}
          loading="lazy"
          decoding="async"
          className="-ml-3 size-10 rounded-full object-cover ring-2 ring-white first:ml-0"
        />
      ))}
    </div>
    <p className="font-semibold text-fg text-sm">{label}</p>
  </div>
);
