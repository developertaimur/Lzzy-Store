import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CompareTable } from "@/components/compare/compare-table";

export const metadata: Metadata = {
  title: "Product comparison",
  description: "Your selected products side by side: prices, availability and specifications.",
  robots: { index: false, follow: true },
};

/** The comparison itself. The selection is read from this browser after hydration (like the wishlist). */
export default function CompareViewPage() {
  return (
    <div className="container-page min-h-[calc(100dvh-var(--lz-header-h))] pb-20 pt-5 lg:pt-8">
      <Breadcrumbs items={[{ label: "Compare", href: "/compare" }, { label: "Comparison" }]} />
      <header className="mb-6 mt-4 lg:mb-8">
        <h1 className="text-2xl sm:text-3xl">Compare Products</h1>
        <p className="mt-2 max-w-xl text-muted">Side-by-side comparison of your selected products.</p>
      </header>
      <CompareTable />
    </div>
  );
}
