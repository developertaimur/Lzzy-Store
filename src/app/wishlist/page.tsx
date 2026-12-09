import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { WishlistView } from "@/components/shop/wishlist-view";

export const metadata: Metadata = {
  title: "Your wishlist",
  description: "Products you saved on this device.",
  robots: { index: false, follow: true },
};

export default function WishlistPage() {
  // Content loads from this browser after hydration; the min height keeps the footer from jumping.
  return (
    <div className="container-page min-h-[calc(100dvh-var(--lz-header-h))] pb-20 pt-5 lg:pt-8">
      <Breadcrumbs items={[{ label: "Wishlist" }]} />
      <h1 className="mb-6 mt-4 text-2xl sm:text-3xl lg:mb-10">Your wishlist</h1>
      <WishlistView />
    </div>
  );
}
