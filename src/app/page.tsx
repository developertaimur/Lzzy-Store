import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { HERO_SLIDES, SETUP_BUNDLE } from "@/config/home";
import { getBrands, getCategories, getDealOfTheWeek, getProduct, getProducts, getReviews } from "@/lib/api";
import { formatPKR, getPrice } from "@/lib/price";
import { HeroSlider, type HeroSlide } from "@/components/motion/hero-slider";
import { ProductRail } from "@/components/product/product-rail";
import { CategoryTile } from "@/components/shop/category-tile";
import { DealOfTheWeek } from "@/components/shop/deal-of-the-week";
import { BrandStrip } from "@/components/shop/brand-strip";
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

export default async function HomePage() {
  const [heroProducts, featured, categories, deal, newest, bundle, brands, reviews] = await Promise.all([
    Promise.all(HERO_SLIDES.map((s) => getProduct(s.productSlug))),
    getProducts({ sort: "featured", perPage: 8 }),
    getCategories(),
    getDealOfTheWeek(),
    getProducts({ sort: "newest", perPage: 8 }),
    Promise.all(SETUP_BUNDLE.productSlugs.map((slug) => getProduct(slug))),
    getBrands(),
    getHomeReviews(),
  ]);
  const bundleProducts = bundle.filter((p): p is WooProduct => p !== null);

  const slides: HeroSlide[] = HERO_SLIDES.flatMap((slide, i) => {
    const product = heroProducts[i];
    if (!product) return [];
    return [
      {
        ...slide,
        product: {
          name: product.name,
          slug: product.slug,
          price: formatPKR(getPrice(product)),
          rating: Number(product.average_rating).toFixed(1),
          image: { src: product.images[0]?.src ?? "", alt: product.images[0]?.alt ?? product.name },
          category: product.categories[0]?.slug,
        },
      },
    ];
  });

  return (
    <>
      <HeroSlider slides={slides} />
      <TrustStrip />

      <ProductRail
        title="Featured this week"
        products={featured.items.filter((p) => p.featured).slice(0, 8)}
        action={
          <Link href="/shop" className="inline-flex min-h-tap items-center gap-1.5 text-sm font-medium link-underline">
            Shop all
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        }
      />

      <section aria-labelledby="home-categories" className="container-page py-12 lg:py-16" data-anim="reveal">
        <div className="flex items-end justify-between gap-4">
          <h2 id="home-categories" className="text-xl lg:text-2xl">
            Shop by category
          </h2>
          <Link href="/categories" className="inline-flex min-h-tap items-center gap-1.5 text-sm font-medium link-underline">
            All categories
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3">
          {categories.slice(0, 6).map((category) => (
            <li key={category.id}>
              <CategoryTile category={category} />
            </li>
          ))}
        </ul>
      </section>

      {deal && (
        <div className="container-page py-12 lg:py-16" data-anim="reveal">
          <DealOfTheWeek product={deal} />
        </div>
      )}

      <ProductRail
        title="New arrivals"
        products={newest.items}
        action={
          <Link href="/shop?sort=newest" className="inline-flex min-h-tap items-center gap-1.5 text-sm font-medium link-underline">
            See what is new
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        }
      />

      <SetupBundle products={bundleProducts} />

      <BrandStrip brands={[...brands].sort((a, b) => b.count - a.count)} />

      <ReviewsCarousel reviews={reviews.items} average={reviews.average} total={reviews.total} />

      <NewsletterForm />
    </>
  );
}
