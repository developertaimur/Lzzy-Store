import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WooCategory } from "@/types/woo";
import { categoryIcon, imageExists } from "@/components/product/product-image";

/**
 * Category card for the Shop by category page (client page reference, R5): a real product photo from the category,
 * whole on a centred plate, on a soft cyan-to-purple surface with the category icon in a small white tile, then the
 * real name, description and product count, and a Bright Cyan arrow. The whole card is one link. A category without
 * products shows its line icon instead of a photo and "No products yet" instead of a count (never an invented number).
 */
export function CategoryCard({
  category,
  image,
  priority = false,
  headingLevel = 3,
}: {
  category: WooCategory;
  /** A product photo from this category (first listed product), or null. */
  image: string | null;
  priority?: boolean;
  headingLevel?: 2 | 3;
}) {
  const Icon = categoryIcon(category.slug);
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const photo = image && imageExists(image) ? image : null;
  return (
    <Link
      href={`/category/${category.slug}`}
      className="card group flex h-full flex-col p-2.5 transition-[border-color,box-shadow] duration-300 hover:border-accent/50 hover:shadow-soft"
      data-anim-item
    >
      <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-linear-to-br from-accent/12 to-purple/12">
        {photo ? (
          // The square product photo sits whole on a centred plate: nothing of the product is cropped.
          <span className="absolute inset-y-4 left-1/2 aspect-square -translate-x-1/2 overflow-hidden rounded-xl bg-surface shadow-[0_6px_16px_-8px_rgb(21_25_28/0.25)]">
            <Image
              src={photo}
              alt=""
              fill
              sizes="(min-width: 1280px) 220px, (min-width: 1024px) 17vw, (min-width: 640px) 34vw, 70vw"
              priority={priority}
              className="object-cover transition-[scale] duration-700 ease-out group-hover:scale-[1.04]"
            />
          </span>
        ) : (
          <span className="absolute inset-0 flex items-center justify-center">
            <Icon aria-hidden="true" strokeWidth={1} className="size-[40%] text-accent-fg" />
          </span>
        )}
        <span className="absolute left-2.5 top-2.5 inline-flex size-10 items-center justify-center rounded-xl bg-surface text-accent-fg shadow-[0_2px_8px_rgb(21_25_28/0.12)]">
          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
        </span>
      </span>
      <span className="flex flex-1 flex-col px-2 pb-2 pt-3.5">
        <Heading className="text-base lg:text-lg">{category.name}</Heading>
        <span className="mt-1 line-clamp-2 text-sm text-muted">{category.description}</span>
        <span className="mt-auto flex items-center justify-between gap-3 pt-4">
          {category.count > 0 ? (
            <span className="rounded-pill bg-accent/12 px-3 py-1 text-xs font-bold text-accent-fg tabular-nums">
              {category.count} {category.count === 1 ? "product" : "products"}
            </span>
          ) : (
            <span className="rounded-pill bg-surface-2 px-3 py-1 text-xs font-bold text-muted">No products yet</span>
          )}
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-pill bg-accent text-accent-ink transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.25} />
          </span>
        </span>
      </span>
    </Link>
  );
}
