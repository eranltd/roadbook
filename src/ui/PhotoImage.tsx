import type { Photo } from "../data/photos";

type PhotoImageProps = {
  photo: Photo;
  /** Intrinsic size of the file, so the box is reserved before it loads. */
  width: number;
  height: number;
  className?: string;
  /** The first screen's photo loads at once; the rest wait until they near the viewport. */
  eager?: boolean;
  /** Use "" when a caption or name beside the photo already says what it shows. */
  alt?: string;
};

/** AVIF first (precached for offline), WebP for browsers without AVIF. */
export function PhotoImage({ photo, width, height, className = "", eager = false, alt = photo.alt }: PhotoImageProps) {
  return (
    <picture className={`photo ${className}`}>
      <source srcSet={photo.avif} type="image/avif" />
      <img
        src={photo.webp}
        width={width}
        height={height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}
