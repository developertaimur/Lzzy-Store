import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { formatPKR, getPrice, getRegularPrice, savingAmount, discountPercent } from "@/lib/price";
import { stockLabel } from "@/lib/stock";
import { Countdown } from "@/components/ui/countdown";
import { ProductImage } from "@/components/product/product-image";

/**
 * Charcoal "Deal of the week" banner with a live countdown to `date_on_sale_to`.
 * Used on /deals and the home page. `headingLevel` keeps the outline correct on each page.
 */
export function DealOfTheWeek({
  product,
  headingLevel = "h2",
  showAllDealsLink = true,
}: {
  product: WooProduct;
  headingLevel?: "h1" | "h2";
  showAllDealsLink?: boolean;
}) {
  const Heading = headingLevel;
  const shortText = product.short_description.replace(/<[^>]+>/g, "");
  return (
    <section aria-labelledby="deal-heading" className="overflow-hidden rounded-card bg-charcoal text-white">
      <div className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
        <div className="order-2 lg:order-1">
          <p className="eyebrow text-olive-on-dark">Deal of the week · −{discountPercent(product)}%</p>
          <Heading id="deal-heading" className="mt-3 text-xl text-white sm:text-2xl lg:text-3xl">
            {product.name}
          </Heading>
          <p className="mt-3 max-w-lg text-sm text-white sm:text-base">{shortText}</p>
          <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="price text-2xl text-white lg:text-3xl">
              <span className="sr-only">Deal price </span>
              {formatPKR(getPrice(product))}
            </span>
            <s className="text-base tabular-nums text-white">
              <span className="sr-only">Regular price </span>
              {formatPKR(getRegularPrice(product))}
            </s>
            <span className="rounded-pill bg-charcoal-2 px-2.5 py-1 text-xs font-bold text-olive-on-dark">
              You save {formatPKR(savingAmount(product))}
            </span>
          </p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-eyebrow text-white">Ends Sunday midnight</p>
          <Countdown deadline={product.date_on_sale_to} onDark className="mt-2" />
          <p className="mt-4 text-sm font-semibold text-white">{stockLabel(product)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/product/${product.slug}`} className="btn btn-on-dark">
              Shop the deal
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            {showAllDealsLink && (
              <Link href="/deals" className="btn border border-white/40 text-white hover:border-white">
                All deals
              </Link>
            )}
          </div>
        </div>
        <Link
          href={`/product/${product.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="relative order-1 block aspect-square overflow-hidden rounded-card bg-charcoal-2 lg:order-2"
        >
          <ProductImage
            src={product.images[0]?.src ?? ""}
            alt=""
            category={product.categories[0]?.slug}
            label={product.name}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="dark:bg-charcoal-2"
          />
        </Link>
      </div>
    </section>
  );
}
