import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, Clock, MapPin, MessageCircle, PackageCheck, PackageSearch, Receipt, Repeat } from "lucide-react";
import { SHIPPING, SITE } from "@/config/site";
import { OrderSteps } from "@/components/support/order-steps";
import { PolicySections, type PolicySection } from "@/components/support/policy-sections";
import { SupportIntro } from "@/components/support/support-intro";
import { SupportNote } from "@/components/support/support-section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shipping policy",
  description: `How ${SITE.name} processes and delivers orders across Pakistan: payment verification, shipping charges, delivery in ${SHIPPING.deliveryDays}, tracking and delays.`,
  path: "/shipping",
});

/**
 * Client copy: requirment/Shipping Policy.docx, wording unchanged. Layout: PDF "Lzzy Tech Redesign", 12.2 A.
 * WordPress: a normal page, linked from the footer and Support menu.
 */
const SECTIONS: PolicySection[] = [
  {
    id: "delivery-coverage",
    title: "Delivery coverage",
    icon: MapPin,
    body: (
      <p>
        Lzzy Tech delivers across Pakistan, covering all areas where courier services are available. Customers can
        place orders from any location in Pakistan, subject to courier service availability at their address.
      </p>
    ),
  },
  {
    id: "order-processing",
    title: "Order processing",
    icon: PackageCheck,
    body: <p>Order processing begins only after successful payment verification. Our order process works as follows:</p>,
    after: (
      <>
        <OrderSteps />
        <SupportNote className="mt-3">Orders will not be processed or dispatched until payment has been verified.</SupportNote>
      </>
    ),
  },
  {
    id: "shipping-charges",
    title: "Shipping charges",
    icon: Receipt,
    tone: "purple",
    body: (
      <>
        <p>
          Shipping charges are calculated based on the product or parcel weight and the delivery location. Charges may
          vary depending on these factors.
        </p>
        <SupportNote>Any applicable shipping charges will be communicated to the customer before order dispatch.</SupportNote>
      </>
    ),
  },
  {
    id: "delivery-time",
    title: "Estimated delivery time",
    icon: Clock,
    body: (
      <>
        <p>
          Orders are generally delivered within <strong>{SHIPPING.deliveryDays}</strong> after successful payment
          verification.
        </p>
        <p>
          Delivery times may vary depending on the customer&apos;s location and the courier service. Deliveries to
          remote areas may take additional time.
        </p>
      </>
    ),
  },
  {
    id: "tracking",
    title: "Courier and tracking",
    icon: PackageSearch,
    body: (
      <>
        <p>
          Once an order has been dispatched, Lzzy Tech will share the courier information and tracking number with the
          customer through their provided contact details.
        </p>
        <p>
          Customers can use the tracking number on the relevant courier company&apos;s website to check their shipment
          status.
        </p>
      </>
    ),
  },
  {
    id: "delivery-attempts",
    title: "Delivery attempts",
    icon: Repeat,
    body: (
      <>
        <p>Delivery attempts are handled according to the courier company&apos;s own policies.</p>
        <p>
          If the customer is unavailable at the time of delivery, the courier may attempt delivery again. After repeated
          unsuccessful attempts, the parcel may be returned to Lzzy Tech.
        </p>
      </>
    ),
  },
  {
    id: "delays",
    title: "Shipping delays",
    icon: CalendarClock,
    tone: "purple",
    body: (
      <>
        <p>Delivery may be delayed due to circumstances beyond our control, including:</p>
        <ul>
          <li>Courier service delays</li>
          <li>Adverse weather conditions</li>
          <li>Public holidays</li>
          <li>Unexpected circumstances affecting transportation or delivery</li>
        </ul>
        <p>
          In such situations, delivery timelines may be extended. Lzzy Tech will communicate relevant updates to
          customers where applicable.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    icon: MessageCircle,
    body: (
      <p>
        For any shipping-related questions, reach out via our <Link href="/contact">Contact</Link> page.
      </p>
    ),
  },
];

export default function ShippingPage() {
  return (
    <>
      <SupportIntro
        crumbs={[{ label: "Shipping policy" }]}
        eyebrow="Support"
        title="Shipping "
        highlight="policy"
        lead="At Lzzy Tech, we aim to deliver your orders safely and efficiently. Please review our Shipping Policy to understand how order processing, delivery, and shipment tracking work."
        updated="Last updated 17 December 2026"
        art="shipping"
      />
      <PolicySections sections={SECTIONS} />
    </>
  );
}
