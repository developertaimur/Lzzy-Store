import type { Metadata } from "next";
import Link from "next/link";
import { Tag } from "lucide-react";
import { getCollectionData, getDealOfTheWeek, getProducts } from "@/lib/api";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { DealOfTheWeek } from "@/components/shop/deal-of-the-week";
import { ShopView } from "@/components/shop/shop-view";
import { parseShopParams, serializeShopParams, toProductQuery } from "@/components/shop/shop-params";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Deals",
  description: "Current discounts on keyboards, mice, headsets, monitors and more at Lzzy Tech. Delivery across Pakistan.",
  path: "/deals",
});

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const SCOPE = { onSale: true };

export default async function DealsPage({ searchParams }: Props) {
  const filters = parseShopParams(await searchParams);
  const [deal, page, facets, anyDeal] = await Promise.all([
    getDealOfTheWeek(),
    getProducts(toProductQuery(filters, SCOPE)),
    getCollectionData(SCOPE),
    // Is anything on sale at all (ignoring the shopper's filters)? WooCommerce: `on_sale=true&per_page=1`.
    getProducts({ onSale: true, perPage: 1 }),
  ]);

  return (
    <div className="container-page pb-20 pt-5 lg:pt-8">
      <Breadcrumbs items={[{ label: "Deals" }]} />
      <header className="mb-6 mt-4 lg:mb-10">
        <h1 className="text-2xl sm:text-3xl">Deals</h1>
        {anyDeal.total > 0 && (
          <p className="mt-2 max-w-xl">
            Real discounts on gear we would use ourselves. Prices are already reduced; no codes needed.
          </p>
        )}
      </header>
      {anyDeal.total === 0 ? (
        <NoDeals />
      ) : (
        <>
          {deal && <DealOfTheWeek product={deal} showAllDealsLink={false} />}
          <h2 className="mb-6 mt-12 text-xl lg:mt-16 lg:text-2xl">All deals</h2>
          <ShopView key={serializeShopParams(filters)} initialFilters={filters} initialPage={page} facets={facets} scope={SCOPE} />
        </>
      )}
    </div>
  );
}

/**
 * Shown when no product has a sale price (client wording). Same layout as the cart and wishlist empty states:
 * icon disc, message, one action. WooCommerce: the "no products found" template of the on-sale listing.
 */
function NoDeals() {
  return (
    <section aria-labelledby="no-deals" className="rounded-card border border-line bg-surface px-6 py-16 text-center">
      <span className="mx-auto flex size-16 items-center justify-center rounded-pill bg-surface-2 text-ink">
        <Tag aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
      </span>
      <h2 id="no-deals" className="mt-4 text-xl">
        No deals are available right now.
      </h2>
      <p className="mx-auto mt-2 max-w-md">
        Explore our full product collection and find the right gear for your setup.
      </p>
      <Link href="/shop" className="btn btn-primary mt-6">
        Shop all products
      </Link>
    </section>
  );
}
