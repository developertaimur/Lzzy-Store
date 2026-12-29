"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { cn } from "@/lib/cn";
import { ProductCard } from "@/components/product/product-card";

/**
 * "Featured products" on the home page (client homepage reference, R5): the store's featured products in the shared
 * product card, with filter chips. The chips are built from the featured products' own categories (only categories
 * that have a featured product get a chip), so every chip shows real products. Chips are toggle buttons
 * (aria-pressed); the grid updates in place.
 */
export function FeaturedProducts({
  products,
  chips,
}: {
  products: WooProduct[];
  chips: { slug: string; name: string }[];
}) {
  const [active, setActive] = useState<string | null>(null);
  if (products.length === 0) return null;
  const shown = active ? products.filter((p) => p.categories.some((c) => c.slug === active)) : products;
  const options = [{ slug: null, name: "All" }, ...chips];

  return (
    <section aria-labelledby="home-featured" className="container-page py-12 lg:py-16" data-anim="reveal">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <h2 id="home-featured" className="heading-marker text-xl lg:text-2xl">
          Featured products
        </h2>
        {chips.length > 1 && (
          <div role="group" aria-label="Filter featured products" className="-mx-1 flex flex-wrap gap-1.5">
            {options.map((option) => {
              const pressed = active === option.slug;
              return (
                <button
                  key={option.slug ?? "all"}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setActive(option.slug)}
                  className={cn(
                    "inline-flex min-h-tap items-center rounded-pill px-4 text-sm font-bold transition-colors",
                    pressed ? "bg-accent text-accent-ink" : "text-ink hover:bg-surface-2",
                  )}
                >
                  {option.name}
                </button>
              );
            })}
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {active ? `${shown.length} ${shown.length === 1 ? "product" : "products"} shown` : ""}
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((product, index) => (
          <li key={product.id}>
            <ProductCard product={product} priority={index < 2} />
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center">
        <Link href="/shop" className="btn btn-outline h-12 px-7">
          Shop all products
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </p>
    </section>
  );
}
