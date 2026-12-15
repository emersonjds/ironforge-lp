type ScreenImageProps = {
  name: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
};

export const ScreenImage = ({
  name,
  alt,
  width,
  height,
  priority = false,
}: ScreenImageProps) => {
  const path = `/screens/${name}`;
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`${path}-${width}.avif 1x, ${path}-${width * 2}.avif 2x`}
      />
      <img
        src={`${path}-${width}.webp`}
        srcSet={`${path}-${width}.webp 1x, ${path}-${width * 2}.webp 2x`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? undefined : "async"}
        fetchPriority={priority ? "high" : undefined}
        className="block h-auto w-full"
      />
    </picture>
  );
};
