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
  const sizes = `(max-width: ${width}px) calc(100vw - 40px), ${width}px`;
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`${path}-${width}.avif ${width}w, ${path}-${width * 2}.avif ${width * 2}w`}
        sizes={sizes}
      />
      <img
        src={`${path}-${width}.webp`}
        srcSet={`${path}-${width}.webp ${width}w, ${path}-${width * 2}.webp ${width * 2}w`}
        sizes={sizes}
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
