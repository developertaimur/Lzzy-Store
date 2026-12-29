import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { formatPKR, getPrice, getRegularPrice, savingAmount, discountPercent } from "@/lib/price";
import { stockLabel } from "@/lib/stock";
import { Countdown } from "@/components/ui/countdown";
import { ProductImage } from "@/components/product/product-image";

/**
 * "Deal of the week" card (white, charcoal in Dark Mode) with a live countdown to `date_on_sale_to`.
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
    <section aria-labelledby="deal-heading" className="card overflow-hidden text-ink">
      <div className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
        <div className="order-2 lg:order-1">
          <p className="eyebrow text-accent-fg">Deal of the week · −{discountPercent(product)}%</p>
          <Heading id="deal-heading" className="mt-3 text-xl text-ink sm:text-2xl lg:text-3xl">
            {product.name}
          </Heading>
          <p className="mt-3 max-w-lg text-sm text-ink sm:text-base">{shortText}</p>
          <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="price text-2xl text-ink lg:text-3xl">
              <span className="sr-only">Deal price </span>
              {formatPKR(getPrice(product))}
            </span>
            <s className="text-base tabular-nums text-ink">
              <span className="sr-only">Regular price </span>
              {formatPKR(getRegularPrice(product))}
            </s>
            <span className="rounded-pill bg-surface-2 px-2.5 py-1 text-xs font-bold text-accent-fg">
              You save {formatPKR(savingAmount(product))}
            </span>
          </p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-eyebrow text-ink">Ends Sunday midnight</p>
          <Countdown deadline={product.date_on_sale_to} onDark className="mt-2" />
          <p className="mt-4 text-sm font-semibold text-ink">{stockLabel(product)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/product/${product.slug}`} className="btn btn-primary">
              Shop the deal
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            {showAllDealsLink && (
              <Link href="/deals" className="btn border border-ink/20 text-ink hover:border-ink">
                All deals
              </Link>
            )}
          </div>
        </div>
        <Link
          href={`/product/${product.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="relative order-1 block aspect-square overflow-hidden rounded-card bg-surface-2 lg:order-2"
        >
          <ProductImage
            src={product.images[0]?.src ?? ""}
            alt=""
            category={product.categories[0]?.slug}
            label={product.name}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="dark:bg-surface-2"
          />
        </Link>
      </div>
    </section>
  );
}
