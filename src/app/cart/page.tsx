import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review your cart. Cash on Delivery across Pakistan, free delivery over Rs 10,000.",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="container-page pb-20 pt-5 lg:pt-8">
      <Breadcrumbs items={[{ label: "Cart" }]} />
      <h1 className="mb-6 mt-4 text-2xl sm:text-3xl lg:mb-10">Your cart</h1>
      <CartView />
    </div>
  );
}
