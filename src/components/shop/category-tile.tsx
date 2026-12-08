import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WooCategory } from "@/types/woo";
import { CategoryImage } from "@/components/product/product-image";

/** Category card (image 4:3, name, count). Used on /categories and the home page. */
export function CategoryTile({ category, priority = false }: { category: WooCategory; priority?: boolean }) {
  return (
    <Link href={`/category/${category.slug}`} className="group block rounded-card" data-anim-item>
      <div className="relative aspect-[4/3] overflow-hidden rounded-card">
        <CategoryImage
          src={category.image?.src ?? ""}
          alt={category.image?.alt ?? category.name}
          category={category.slug}
          sizes="(min-width: 1024px) 30vw, 50vw"
          priority={priority}
          className="transition-[scale] duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-pill bg-bg/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
        </span>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-2">
        <h3 className="text-base lg:text-lg">{category.name}</h3>
        <span className="shrink-0 text-xs text-muted tabular-nums">
          {category.count} {category.count === 1 ? "product" : "products"}
        </span>
      </div>
      <p className="mt-1 hidden text-sm text-muted sm:line-clamp-2">{category.description}</p>
    </Link>
  );
}
