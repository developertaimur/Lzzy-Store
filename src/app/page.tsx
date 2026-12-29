import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { HERO, HOME_CATEGORY_TILES, SETUP_BUNDLE } from "@/config/home";
import { getCategories, getDealOfTheWeek, getProduct, getProducts, getReviews } from "@/lib/api";
import { HomeHero } from "@/components/home/home-hero";
import { HomeCategories, categoryTile, type HomeCategoryTile } from "@/components/home/home-categories";
import { FeaturedProducts } from "@/components/home/featured-products";
import { ProductRail } from "@/components/product/product-rail";
import { DealOfTheWeek } from "@/components/shop/deal-of-the-week";
import { SetupBundle } from "@/components/shop/setup-bundle";
import { TrustStrip } from "@/components/layout/trust-strip";
import { ReviewsCarousel, type CarouselReview } from "@/components/product/reviews-carousel";
import { NewsletterForm } from "@/components/ui/newsletter-form";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Best recent reviews for the carousel: 4 stars and up, with enough text to read, one per product. */
async function getHomeReviews(): Promise<{ items: CarouselReview[]; average: number; total: number }> {
  const [reviews, { items: products }] = await Promise.all([getReviews(), getProducts({ perPage: 100 })]);
  const byId = new Map(products.map((p) => [p.id, p]));
  const seen = new Set<number>();
  const items: CarouselReview[] = [];
  for (const r of reviews) {
    const product = byId.get(r.product_id);
    if (!product || r.rating < 4 || r.review.length < 70 || seen.has(r.product_id)) continue;
    seen.add(r.product_id);
    items.push({
      id: r.id,
      reviewer: r.reviewer,
      rating: r.rating,
      review: r.review,
      date: r.date_created,
      verified: r.verified,
      productName: product.name,
      productSlug: product.slug,
    });
    if (items.length === 8) break;
  }
  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
  return { items, average, total: reviews.length };
}

/** The six home category tiles: real categories with their first listed product's photo, plus the PC components group. */
async function getHomeCategoryTiles(): Promise<HomeCategoryTile[]> {
  const categories = await getCategories();
  const tiles = await Promise.all(
    HOME_CATEGORY_TILES.map(async (key): Promise<HomeCategoryTile | null> => {
      if (key === "pc-components") {
        return { key, label: "PC components", href: "/categories#pc-components", image: null };
      }
      const category = categories.find((c) => c.slug === key);
      if (!category) return null;
      const { items } = await getProducts({ category: key, sort: "featured", perPage: 1 });
      return categoryTile(category, items[0]?.images[0]?.src ?? null);
    }),
  );
  return tiles.filter((tile): tile is HomeCategoryTile => tile !== null);
}

/** Homepage, in the order of the client's homepage reference (R5): hero, trust row, categories, featured products. */
export default async function HomePage() {
  const [heroProducts, featured, categories, tiles, deal, newest, bundle, reviews] = await Promise.all([
    Promise.all(HERO.productSlugs.map((slug) => getProduct(slug))),
    getProducts({ sort: "featured", perPage: 8 }),
    getCategories(),
    getHomeCategoryTiles(),
    getDealOfTheWeek(),
    getProducts({ sort: "newest", perPage: 8 }),
    Promise.all(SETUP_BUNDLE.productSlugs.map((slug) => getProduct(slug))),
    getHomeReviews(),
  ]);
  const bundleProducts = bundle.filter((p): p is WooProduct => p !== null);
  const featuredProducts = featured.items.filter((p) => p.featured).slice(0, 8);
  // One chip per category that has a featured product, in the store's category order, at most four.
  const chips = categories
    .filter((c) => featuredProducts.some((p) => p.categories.some((pc) => pc.slug === c.slug)))
    .slice(0, 4)
    .map((c) => ({ slug: c.slug, name: c.name }));

  return (
    <>
      <HomeHero products={heroProducts.filter((p): p is WooProduct => p !== null)} />
      <TrustStrip />

      <HomeCategories tiles={tiles} />

      <FeaturedProducts products={featuredProducts} chips={chips} />

      {deal && (
        <div className="container-page py-12 lg:py-16" data-anim="reveal">
          <DealOfTheWeek product={deal} />
        </div>
      )}

      <ProductRail
        title="New arrivals"
        products={newest.items}
        action={
          <Link href="/shop?sort=newest" className="inline-flex min-h-tap items-center gap-1.5 text-sm font-bold text-link hover:underline">
            See what is new
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        }
      />

      <SetupBundle products={bundleProducts} />

      <ReviewsCarousel reviews={reviews.items} average={reviews.average} total={reviews.total} />

      <NewsletterForm />
    </>
  );
}
