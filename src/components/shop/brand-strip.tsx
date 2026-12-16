import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WooBrand } from "@/types/woo";

/**
 * Typographic brand row (no third-party logos are bundled): the top `limit` brands. Scrolls sideways on mobile, grid from 768px.
 * WordPress: Brands taxonomy terms (Perfect Brands for WooCommerce, or core brands since WooCommerce 9.6).
 */
export function BrandStrip({ brands, limit = 12 }: { brands: WooBrand[]; limit?: number }) {
  if (brands.length === 0) return null;
  const shown = brands.slice(0, limit);
  return (
    <section aria-labelledby="home-brands" className="py-12 lg:py-16" data-anim="reveal">
      <div className="container-page flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Brands we stock</p>
          <h2 id="home-brands" className="mt-2 text-xl lg:text-2xl">
            Names you already trust
          </h2>
        </div>
        <Link href="/brands" className="inline-flex min-h-tap shrink-0 items-center gap-1.5 text-sm font-medium link-underline">
          All brands
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
      <ul className="container-page mt-6 flex snap-x gap-3 overflow-x-auto pb-2 scroll-px-4 scrollbar-none sm:scroll-px-6 md:grid md:grid-cols-4 md:overflow-visible lg:grid-cols-6">
        {shown.map((brand) => (
          <li key={brand.id} className="relative shrink-0 snap-start" data-anim-item>
            <Link
              href={`/brand/${brand.slug}`}
              className="group flex h-16 min-w-36 items-center justify-between gap-4 rounded-card border border-line px-5 transition-colors hover:border-ink/40 md:min-w-0 lg:h-20"
            >
              <span className="truncate font-display text-lg font-bold tracking-heading text-muted transition-colors group-hover:text-ink">
                {brand.name}
              </span>
              <span className="text-xs text-muted tabular-nums">
                {brand.count}
                <span className="sr-only"> {brand.count === 1 ? "product" : "products"}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
