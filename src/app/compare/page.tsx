import type { Metadata } from "next";
import type { WooProduct } from "@/types/woo";
import { COMPARE_CATEGORIES, COMPARE_MAX } from "@/config/compare";
import { getProducts } from "@/lib/api";
import { isComparableCategory } from "@/lib/compare";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CompareSelector } from "@/components/compare/compare-selector";

export const metadata: Metadata = pageMetadata({
  title: "Compare products",
  description: `Compare up to ${COMPARE_MAX} keyboards, mice, headsets, monitors or PC components side by side: prices and specifications.`,
  path: "/compare",
});

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/**
 * Product selection for the comparison (Navbar → Compare). `?category=mice` opens a category directly.
 * WordPress: a custom page template; the selection lives in a cookie or local storage (see WORDPRESS-NOTES.md).
 */
export default async function ComparePage({ searchParams }: Props) {
  const raw = (await searchParams).category;
  const slug = typeof raw === "string" && isComparableCategory(raw) ? raw : null;
  const products: WooProduct[] = slug ? (await getProducts({ category: slug, perPage: 100 })).items : [];

  return (
    <div className="container-page min-h-[calc(100dvh-var(--lz-header-h))] pb-20 pt-5 lg:pt-8">
      <Breadcrumbs items={[{ label: "Compare" }]} />
      <header className="mb-6 mt-4 lg:mb-8">
        <h1 className="text-2xl sm:text-3xl">
          Compare <span className="text-accent-fg">products</span>
        </h1>
        <p className="mt-2 max-w-xl">
          Choose a category, then add 2 to {COMPARE_MAX} in-stock products to compare their prices and specifications
          side by side.
        </p>
      </header>
      <CompareSelector
        key={slug ?? "none"}
        categories={COMPARE_CATEGORIES.map(({ slug: value, name }) => ({ slug: value, name }))}
        initialCategory={slug}
        initialProducts={products}
      />
    </div>
  );
}
