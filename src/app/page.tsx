import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "@/config/home";
import { getCategories, getDealOfTheWeek, getProduct, getProducts } from "@/lib/api";
import { formatPKR, getPrice } from "@/lib/price";
import { HeroSlider, type HeroSlide } from "@/components/motion/hero-slider";
import { ProductRail } from "@/components/product/product-rail";
import { CategoryTile } from "@/components/shop/category-tile";
import { DealOfTheWeek } from "@/components/shop/deal-of-the-week";

export default async function HomePage() {
  const [heroProducts, featured, categories, deal] = await Promise.all([
    Promise.all(HERO_SLIDES.map((s) => getProduct(s.productSlug))),
    getProducts({ sort: "featured", perPage: 8 }),
    getCategories(),
    getDealOfTheWeek(),
  ]);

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
    </>
  );
}
