import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";
import type { WooCategory } from "@/types/woo";
import { cn } from "@/lib/cn";
import { categoryIcon, imageExists } from "@/components/product/product-image";

export type HomeCategoryTile = {
  key: string;
  label: string;
  href: string;
  /** A real product photo from the category (its first listed product), or null for an icon tile. */
  image: string | null;
  /** Category slug for the fallback icon. */
  icon?: string;
};

/** Soft coloured surfaces, alternating Bright Cyan and Vivid Purple tints (client homepage reference). */
const SURFACES = ["bg-accent/10", "bg-purple/10"];

/**
 * "Shop by category" on the home page (client homepage reference, R5): six tiles with real product imagery on soft
 * coloured surfaces and clear labels, plus "View all categories". A tile without a product photo shows the
 * category's line icon instead (never a stand-in photo).
 */
export function HomeCategories({ tiles }: { tiles: HomeCategoryTile[] }) {
  return (
    <section aria-labelledby="home-categories" className="container-page py-12 lg:py-16" data-anim="reveal">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <h2 id="home-categories" className="heading-marker text-xl lg:text-2xl">
          Shop by category
        </h2>
        <Link href="/categories" className="inline-flex min-h-tap items-center gap-1.5 text-sm font-bold text-link hover:underline">
          View all categories
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {tiles.map((tile, i) => {
          const Icon = tile.key === "pc-components" ? Cpu : categoryIcon(tile.icon);
          return (
            <li key={tile.key} data-anim-item>
              <Link
                href={tile.href}
                className={cn(
                  "group flex h-full flex-col items-center rounded-card-lg border border-transparent p-3 pb-4 text-center transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-soft",
                  SURFACES[i % SURFACES.length],
                )}
              >
                <span className="relative block aspect-square w-full overflow-hidden rounded-xl bg-surface">
                  {tile.image && imageExists(tile.image) ? (
                    <Image
                      src={tile.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 190px, (min-width: 640px) 30vw, 45vw"
                      className="object-contain transition-[scale] duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-accent/12 to-purple/12">
                      <Icon aria-hidden="true" strokeWidth={1} className="size-[46%] text-accent-fg" />
                    </span>
                  )}
                </span>
                <span className="mt-3 font-display text-sm font-bold text-ink sm:text-base">{tile.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Builds a tile for a real category: its first listed product's photo, or its icon when it has no products. */
export function categoryTile(category: WooCategory, image: string | null): HomeCategoryTile {
  return { key: category.slug, label: category.name, href: `/category/${category.slug}`, image, icon: category.slug };
}
