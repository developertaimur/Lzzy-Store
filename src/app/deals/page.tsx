import type { Metadata } from "next";
import { getCollectionData, getDealOfTheWeek, getProducts } from "@/lib/api";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { DealOfTheWeek } from "@/components/shop/deal-of-the-week";
import { ShopView } from "@/components/shop/shop-view";
import { parseShopParams, serializeShopParams, toProductQuery } from "@/components/shop/shop-params";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Deals",
  description: "This week's deal plus every discounted keyboard, mouse, headset and monitor. Cash on Delivery nationwide.",
  path: "/deals",
});

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const SCOPE = { onSale: true };

export default async function DealsPage({ searchParams }: Props) {
  const filters = parseShopParams(await searchParams);
  const [deal, page, facets] = await Promise.all([
    getDealOfTheWeek(),
    getProducts(toProductQuery(filters, SCOPE)),
    getCollectionData(SCOPE),
  ]);

  return (
    <div className="container-page pb-20 pt-5 lg:pt-8">
      <Breadcrumbs items={[{ label: "Deals" }]} />
      <header className="mb-6 mt-4 lg:mb-10">
        <h1 className="text-2xl sm:text-3xl">Deals</h1>
        <p className="mt-2 max-w-xl text-muted">
          Real discounts on gear we would use ourselves. Prices are already reduced; no codes needed.
        </p>
      </header>
      {deal && <DealOfTheWeek product={deal} showAllDealsLink={false} />}
      <h2 className="mb-6 mt-12 text-xl lg:mt-16 lg:text-2xl">All deals</h2>
      <ShopView key={serializeShopParams(filters)} initialFilters={filters} initialPage={page} facets={facets} scope={SCOPE} />
    </div>
  );
}
