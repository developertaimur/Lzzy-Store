import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategory, getCollectionData, getProducts } from "@/lib/api";
import { categoryIcon } from "@/components/product/product-image";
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
  const category = await getCategory(slug);
  if (!category) return {};
  return pageMetadata({ title: category.name, description: category.description, path: `/category/${category.slug}` });
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const filters = parseShopParams(await searchParams);
  const scope = { category: category.slug };
  const [page, facets] = await Promise.all([
    getProducts(toProductQuery(filters, scope)),
    getCollectionData({ category: category.slug }),
  ]);
  const Icon = categoryIcon(category.slug);

  return (
    <>
      <CollectionHero
        eyebrow="Category"
        title={category.name}
        description={category.description}
        count={category.count}
        crumbs={[{ label: "Categories", href: "/categories" }, { label: category.name }]}
        decoration={<Icon className="size-56 lg:size-72" strokeWidth={0.6} />}
      />
      <div className="container-page pb-20 pt-6 lg:pt-10">
        <ShopView key={serializeShopParams(filters)} initialFilters={filters} initialPage={page} facets={facets} scope={scope} />
      </div>
    </>
  );
}
