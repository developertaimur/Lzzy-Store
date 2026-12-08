import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { WishlistView } from "@/components/shop/wishlist-view";

export const metadata: Metadata = {
  title: "Your wishlist",
  description: "Products you saved on this device.",
  robots: { index: false, follow: true },
};

export default function WishlistPage() {
  return (
    <div className="container-page pb-20 pt-5 lg:pt-8">
      <Breadcrumbs items={[{ label: "Wishlist" }]} />
      <h1 className="mb-6 mt-4 text-2xl sm:text-3xl lg:mb-10">Your wishlist</h1>
      <WishlistView />
    </div>
  );
}
