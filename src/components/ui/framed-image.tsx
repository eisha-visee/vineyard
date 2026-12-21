import Image from "next/image";
import type { ReactNode } from "react";

type FramedImageProps = {
  src: string;
  alt: string;
  aspect?: "4/3" | "3/4" | "3/2";
  mobileAspect?: "4/5";
  unoptimized?: boolean;
  caption?: ReactNode;
  sizes?: string;
  className?: string;
  imageClassName?: string;
};

const ASPECTS = {
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
  "3/2": "aspect-[3/2]",
} as const;

export function FramedImage({
  src,
  alt,
  aspect = "4/3",
  mobileAspect,
  unoptimized = false,
  caption,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  imageClassName = "",
}: FramedImageProps) {
  const aspectClassName = mobileAspect
    ? "aspect-[4/5] md:aspect-[3/4]"
    : ASPECTS[aspect];

  return (
    <figure
      className={`bg-surface-mat border-outline-variant border p-4 ${className}`}
    >
      <div
        className={`bg-surface-container relative w-full overflow-hidden ${aspectClassName}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          unoptimized={unoptimized}
          className={`object-cover ${imageClassName}`}
        />
      </div>
      {caption && <figcaption className="pt-4">{caption}</figcaption>}
    </figure>
  );
}
