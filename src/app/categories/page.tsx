import type { Metadata } from "next";
import type { WooCategory, WooProduct } from "@/types/woo";
import { CATEGORY_GROUPS } from "@/data/category-defs";
import { getCategories, getProduct, getProducts } from "@/lib/api";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CategoryCard } from "@/components/shop/category-card";
import { ProductCollage } from "@/components/home/product-collage";
import { backgroundStyle } from "@/lib/backgrounds";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shop by category",
  description:
    "Browse keyboards, mice, headsets, monitors, webcams, mousepads, microphones, controllers, accessories, PC components, PS5, steering wheels, speakers, power banks, chargers, earbuds, smart watches and WiFi routers.",
  path: "/categories",
});

/** Real product photos for the intro visual. */
const INTRO_PRODUCTS = ["royal-kludge-rk84", "steelseries-arctis-nova-3", "razer-deathadder-v3"];

/**
 * Shop by category (client page reference, R5, a full page redesign): an intro with the heading and product imagery,
 * then every store category as a card, grouped into peripherals, PC components (anchor #pc-components) and
 * accessories. Names, descriptions, counts and links are the store's own; counts are listed products only.
 */
export default async function CategoriesPage() {
  const [categories, introProducts] = await Promise.all([
    getCategories(),
    Promise.all(INTRO_PRODUCTS.map((slug) => getProduct(slug))),
  ]);
  // One real product photo per category: its first listed product (featured first).
  const photos = new Map<string, string | null>(
    await Promise.all(
      categories.map(async (c): Promise<[string, string | null]> => {
        if (c.count === 0) return [c.slug, null];
        const { items } = await getProducts({ category: c.slug, sort: "featured", perPage: 1 });
        return [c.slug, items[0]?.images[0]?.src ?? null];
      }),
    ),
  );
  const grouped = new Set(CATEGORY_GROUPS.flatMap((g) => g.slugs as string[]));
  const groups = CATEGORY_GROUPS.map((group, index) => {
    const list = group.slugs
      .map((slug) => categories.find((c) => c.slug === slug))
      .filter((c): c is WooCategory => Boolean(c));
    // New categories that are not in any group yet join the last group.
    if (index === CATEGORY_GROUPS.length - 1) list.push(...categories.filter((c) => !grouped.has(c.slug)));
    return { ...group, categories: list };
  }).filter((g) => g.categories.length > 0);

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line bg-linear-to-br from-bg to-surface-2">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center dark:opacity-20" style={backgroundStyle("airy")} />
        <div className="container-page grid items-center gap-8 pb-10 pt-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12 lg:pb-12 lg:pt-8">
          <div>
            <Breadcrumbs items={[{ label: "Categories" }]} />
            <p className="mt-6 inline-flex rounded-pill bg-accent/12 px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-eyebrow text-accent-fg lg:mt-10">
              Categories
            </p>
            <h1 className="mt-3 text-[2.25rem] leading-[1.1] sm:text-3xl lg:text-[3.25rem]">
              Shop by <span className="text-accent-fg">category</span>
            </h1>
            <p className="mt-3 max-w-xl text-base lg:text-lg">
              From desk essentials and PC components to audio, charging and gaming gear. Pick where you want to start.
            </p>
          </div>
          <ProductCollage
            products={introProducts.filter((p): p is WooProduct => p !== null)}
            priority
            className="hidden max-w-[440px] lg:block"
          />
        </div>
      </section>

      <div className="container-page pb-20 pt-8 lg:pt-12">
        {groups.map((group, groupIndex) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-title`}
            className="scroll-mt-[calc(var(--lz-header-h)+1.5rem)] pb-10 lg:pb-14"
            data-anim="reveal"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 id={`${group.id}-title`} className="heading-marker text-xl lg:text-2xl">
                {group.title}
              </h2>
              <p className="text-sm text-muted">
                {group.categories.length} {group.categories.length === 1 ? "category" : "categories"}
              </p>
            </div>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-5">
              {group.categories.map((category, index) => (
                <li key={category.id}>
                  <CategoryCard
                    category={category}
                    image={photos.get(category.slug) ?? null}
                    priority={groupIndex === 0 && index < 2}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
