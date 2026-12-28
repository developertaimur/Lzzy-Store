import type { Metadata } from "next";
import { getCategories } from "@/lib/api";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CategoryTile } from "@/components/shop/category-tile";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shop by category",
  description:
    "Browse keyboards, mice, headsets, monitors, webcams, mousepads, microphones, controllers, accessories, PC components, PS5, steering wheels, speakers, power banks, chargers, earbuds, smart watches and WiFi routers.",
  path: "/categories",
});

export default async function CategoriesPage() {
  const categories = await getCategories();
  return (
    <div className="container-page pb-20 pt-5 lg:pt-8">
      <Breadcrumbs items={[{ label: "Categories" }]} />
      <header className="mb-8 mt-4 lg:mb-12">
        <h1 className="text-2xl sm:text-3xl">Shop by category</h1>
        <p className="mt-2 max-w-xl text-muted">
          From desk essentials and PC components to audio, charging and gaming gear. Pick where you want to start.
        </p>
      </header>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3">
        {categories.map((category, index) => (
          <li key={category.id}>
            <CategoryTile category={category} priority={index < 2} />
          </li>
        ))}
      </ul>
    </div>
  );
}
