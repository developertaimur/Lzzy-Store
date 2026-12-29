import type { ReactNode } from "react";
import type { WooProduct } from "@/types/woo";
import { ProductCard } from "./product-card";

/** Section heading + row of product cards: grid on desktop, swipeable row on mobile. */
export function ProductRail({
  title,
  products,
  action,
  id,
}: {
  title: string;
  products: WooProduct[];
  action?: ReactNode;
  id?: string;
}) {
  if (products.length === 0) return null;
  const headingId = id ?? `rail-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <section aria-labelledby={headingId} className="py-12 lg:py-16" data-anim="reveal">
      <div className="container-page flex items-end justify-between gap-4">
        <h2 id={headingId} className="heading-marker text-xl lg:text-2xl">
          {title}
        </h2>
        {action}
      </div>
      <ul className="container-page mt-5 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto pb-3 pt-1 scrollbar-none sm:scroll-px-6 sm:gap-5 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {products.map((product) => (
          <li key={product.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-auto" data-anim-item>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
