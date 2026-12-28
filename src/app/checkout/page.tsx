import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { CheckoutView } from "@/components/checkout/checkout-view";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Checkout with bank transfer. Delivery across Pakistan in 2–5 working days after payment is verified.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  // Content loads from this browser after hydration; the min height keeps the footer from jumping.
  return (
    <div className="container-page min-h-[calc(100dvh-var(--lz-header-h))] pb-20 pt-5 lg:pt-8">
      <Breadcrumbs items={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
      <div className="mb-6 mt-4 flex flex-wrap items-end justify-between gap-3 lg:mb-10">
        <h1 className="text-2xl sm:text-3xl">Checkout</h1>
        <p className="flex items-center gap-1.5 text-sm font-semibold">
          <Lock aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          Bank transfer only
        </p>
      </div>
      <CheckoutView />
    </div>
  );
}
