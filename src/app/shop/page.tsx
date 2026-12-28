import type { Metadata } from "next";
import { getCollectionData, getProducts } from "@/lib/api";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ShopView } from "@/components/shop/shop-view";
import { parseShopParams, serializeShopParams, toProductQuery } from "@/components/shop/shop-params";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shop all accessories",
  description: "Keyboards, mice, headsets, monitors, PC components and desk accessories. Filter by category, price and connectivity. Delivery across Pakistan.",
  path: "/shop",
});

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ShopPage({ searchParams }: Props) {
  const filters = parseShopParams(await searchParams);
  const [page, facets] = await Promise.all([
    getProducts(toProductQuery(filters, {})),
    getCollectionData({}, { allCategories: true }),
  ]);

  return (
    <div className="container-page pb-20 pt-5 lg:pt-8">
      <Breadcrumbs items={[{ label: "Shop" }]} />
      <header className="mb-6 mt-4 lg:mb-10">
        <h1 className="text-2xl sm:text-3xl">Shop all</h1>
        <p className="mt-2 max-w-xl text-muted">
          Every keyboard, mouse, headset and desk essential we stock, checked and delivered across Pakistan.
        </p>
      </header>
      <ShopView
        key={serializeShopParams(filters)}
        initialFilters={filters}
        initialPage={page}
        facets={facets}
        showSearch
      />
    </div>
  );
}
