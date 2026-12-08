import type { Metadata } from "next";
import { OrderSuccessView } from "@/components/checkout/order-success-view";

export const metadata: Metadata = {
  title: "Order placed",
  robots: { index: false, follow: false },
};

export default function OrderSuccessPage() {
  return (
    <div className="container-page max-w-3xl pb-20 pt-10 lg:pt-16">
      <OrderSuccessView />
    </div>
  );
}
