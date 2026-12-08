import type { Metadata } from "next";
import Link from "next/link";
import { getCategories, getProducts } from "@/lib/api";
import { OpenSearchButton } from "@/components/layout/open-search-button";
import { ProductRail } from "@/components/product/product-rail";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/** Custom 404: search, the main categories and a few popular products, so nobody hits a dead end. */
export default async function NotFound() {
  const [categories, popular] = await Promise.all([getCategories(), getProducts({ sort: "rating", perPage: 4 })]);
  return (
    <>
      <section className="container-page flex flex-col items-center py-16 text-center lg:py-24">
        <p className="font-display text-4xl font-bold tracking-tightest text-olive tabular-nums" aria-hidden="true">
          404
        </p>
        <h1 className="mt-4 text-2xl sm:text-3xl">This page is not on our shelves</h1>
        <p className="mt-3 max-w-md text-muted">
          The link may be old or mistyped. Try a search, or start from one of these.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <OpenSearchButton />
          <Link href="/" className="btn btn-outline">
            Back to home
          </Link>
        </div>
        <nav aria-label="Popular categories" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-2">
            {categories.slice(0, 6).map((category) => (
              <li key={category.id}>
                <Link
                  href={`/category/${category.slug}`}
                  className="inline-flex min-h-tap items-center rounded-pill border border-line px-4 text-sm transition-colors hover:border-ink/40"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>
      <ProductRail title="Popular right now" products={popular.items} />
    </>
  );
}
