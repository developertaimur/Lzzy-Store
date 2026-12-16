import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBrands } from "@/lib/api";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { LogoMark } from "@/components/layout/logo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Brands",
  description: "Keychron, Logitech, Razer, HyperX, SteelSeries, Samsung and more, with local warranty and delivery across Pakistan.",
  path: "/brands",
});

export default async function BrandsPage() {
  const brands = [...(await getBrands())].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div className="container-page pb-20 pt-5 lg:pt-8">
      <Breadcrumbs items={[{ label: "Brands" }]} />
      <header className="mb-8 mt-4 lg:mb-12">
        <h1 className="text-2xl sm:text-3xl">Brands we stock</h1>
        <p className="mt-2 max-w-xl text-muted">
          {brands.length} brands, chosen for how they feel on a desk every day. All with local warranty.
        </p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {brands.map((brand) => (
          <li key={brand.id}>
            <Link
              href={`/brand/${brand.slug}`}
              className="group flex h-full items-start gap-4 rounded-card border border-line p-5 transition-colors hover:border-ink/40 hover:bg-surface"
            >
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-pill bg-surface font-display text-base font-bold text-ink transition-colors group-hover:bg-bg"
              >
                {brand.slug === "lzzy-tech" ? <LogoMark className="h-6 w-6" /> : initials(brand.name)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-bold">{brand.name}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink"
                  />
                </span>
                <span className="mt-1 block text-sm text-muted">{brand.description}</span>
                <span className="mt-3 block text-xs text-muted tabular-nums">
                  {brand.count} {brand.count === 1 ? "product" : "products"}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function initials(name: string) {
  const words = name.split(/\s+/);
  return (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase();
}
