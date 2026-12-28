import type { Metadata } from "next";
import Link from "next/link";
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
        {category.count === 0 ? (
          // A new category (e.g. the PC components or the Revision 3 additions) before its first product is published.
          <section aria-labelledby="category-empty" className="rounded-card bg-surface px-6 py-16 text-center">
            <span className="mx-auto flex size-16 items-center justify-center rounded-pill bg-bg text-muted">
              <Icon aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
            </span>
            <h2 id="category-empty" className="mt-4 text-xl">
              No products in {category.name} yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-muted">
              We are adding products to this category. Explore our full product collection, or ask us on WhatsApp about
              a specific product.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/shop" className="btn btn-primary">
                Shop all products
              </Link>
              <Link href="/categories" className="btn btn-outline">
                All categories
              </Link>
            </div>
          </section>
        ) : (
          <ShopView key={serializeShopParams(filters)} initialFilters={filters} initialPage={page} facets={facets} scope={scope} />
        )}
      </div>
    </>
  );
}
