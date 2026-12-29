import Image from "next/image";
import type { WooProduct } from "@/types/woo";
import { cn } from "@/lib/cn";
import { imageExists } from "@/components/product/product-image";

/** Positions of the three photos: large tile left, one top right, one bottom right. */
const TILES = [
  "left-0 top-[14%] w-[64%] rotate-[-3deg]",
  "right-0 top-0 w-[44%] rotate-[4deg]",
  "bottom-0 right-[6%] w-[40%] rotate-[-2deg]",
];

/**
 * Three real product photos arranged as overlapping white tiles: the visual beside the homepage hero and the Shop by
 * category intro (client references show product imagery there). Decorative, so the images have empty alt text.
 * Renders nothing unless all three photos exist.
 */
export function ProductCollage({
  products,
  priority = false,
  className,
}: {
  products: WooProduct[];
  priority?: boolean;
  className?: string;
}) {
  const photos = products.map((p) => p.images[0]?.src).filter((src): src is string => Boolean(src && imageExists(src)));
  if (photos.length < TILES.length) return null;
  return (
    <div aria-hidden="true" className={cn("relative mx-auto aspect-[6/5] w-full", className)}>
      {photos.slice(0, TILES.length).map((src, i) => (
        <div
          key={src}
          className={cn(
            "absolute aspect-square overflow-hidden rounded-[22px] border-4 border-surface bg-surface shadow-[0_24px_48px_-20px_rgb(21_25_28/0.35)]",
            TILES[i],
          )}
        >
          <Image src={src} alt="" fill sizes="(min-width: 1024px) 360px, 60vw" priority={priority && i === 0} className="object-contain" />
        </div>
      ))}
    </div>
  );
}
