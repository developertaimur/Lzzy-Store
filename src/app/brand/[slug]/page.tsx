import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBrand, getCollectionData, getProducts } from "@/lib/api";
import { CollectionHero } from "@/components/shop/collection-hero";
import { ShopView } from "@/components/shop/shop-view";
import { parseShopParams, serializeShopParams, toProductQuery } from "@/components/shop/shop-params";
import { pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = await getBrand(slug);
  if (!brand) return {};
  return pageMetadata({
    title: `${brand.name} in Pakistan`,
    description: `${brand.description} Shop ${brand.name} at Lzzy Tech with local warranty and delivery across Pakistan.`,
    path: `/brand/${brand.slug}`,
  });
}

export default async function BrandPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const brand = await getBrand(slug);
  if (!brand || brand.count === 0) notFound();

  const filters = parseShopParams(await searchParams);
  const scope = { brand: brand.slug };
  const [page, facets] = await Promise.all([
    getProducts(toProductQuery(filters, scope)),
    getCollectionData({ brand: brand.slug }),
  ]);

  return (
    <>
      <CollectionHero
        eyebrow="Brand"
        title={brand.name}
        description={brand.description}
        count={brand.count}
        crumbs={[{ label: "Brands", href: "/brands" }, { label: brand.name }]}
        decoration={
          <span className="font-display text-[12rem] font-extrabold leading-none tracking-tightest lg:text-[16rem]">
            {brand.name.charAt(0)}
          </span>
        }
      />
      <div className="container-page pb-20 pt-6 lg:pt-10">
        <ShopView key={serializeShopParams(filters)} initialFilters={filters} initialPage={page} facets={facets} scope={scope} />
      </div>
    </>
  );
}
