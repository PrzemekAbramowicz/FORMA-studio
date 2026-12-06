/* eslint-disable @next/next/no-img-element -- Local pre-generated WebP variants are served directly on GitHub Pages. */
import { photos, type PhotoId } from "@/data/photos";
import { asset } from "@/lib/site";

const widths = [480, 768, 1280, 1920, 2560];

export function Photo({
  photo,
  sizes,
  className,
  priority = false,
}: {
  photo: PhotoId;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const { width, height, alt } = photos[photo];
  const src = (size: number) => asset(`/images/${photo}-${size}.webp`);

  return (
    <img
      alt={alt}
      width={width}
      height={height}
      className={className}
      srcSet={widths
        .filter((size) => size <= width)
        .map((size) => `${src(size)} ${size}w`)
        .join(", ")}
      sizes={sizes}
      src={src(1280)}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
