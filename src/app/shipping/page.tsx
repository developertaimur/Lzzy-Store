import type { Metadata } from "next";
import Link from "next/link";
import { SHIPPING, SITE } from "@/config/site";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shipping policy",
  description: `How ${SITE.name} processes and delivers orders across Pakistan: payment verification, shipping charges, delivery in ${SHIPPING.deliveryDays}, tracking and delays.`,
  path: "/shipping",
});

/** Client copy: requirment/Shipping Policy.docx. WordPress: a normal page, linked from the footer and Support menu. */
export default function ShippingPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Shipping policy" }]}
        eyebrow="Support"
        title="Shipping policy"
        lead="At Lzzy Tech, we aim to deliver your orders safely and efficiently. Please review our Shipping Policy to understand how order processing, delivery, and shipment tracking work."
        meta="Last updated 17 December 2026"
      />

      <div className="container-page pb-20 pt-10 lg:pt-14">
        <div className="prose-lz max-w-3xl">
          <h2 id="delivery-coverage">1. Delivery coverage</h2>
          <p>
            Lzzy Tech delivers across Pakistan, covering all areas where courier services are available. Customers can
            place orders from any location in Pakistan, subject to courier service availability at their address.
          </p>

          <h2 id="order-processing">2. Order processing</h2>
          <p>Order processing begins only after successful payment verification. Our order process works as follows:</p>
          <ol>
            <li>The customer places an order and completes the bank transfer.</li>
            <li>The customer shares the payment receipt through WhatsApp.</li>
            <li>Our team manually verifies the payment.</li>
            <li>Once payment is successfully verified, the order moves into processing.</li>
          </ol>
          <p>Orders will not be processed or dispatched until payment has been verified.</p>

          <h2 id="shipping-charges">3. Shipping charges</h2>
          <p>
            Shipping charges are calculated based on the product or parcel weight and the delivery location. Charges may
            vary depending on these factors.
          </p>
          <p>Any applicable shipping charges will be communicated to the customer before order dispatch.</p>

          <h2 id="delivery-time">4. Estimated delivery time</h2>
          <p>
            Orders are generally delivered within <strong>{SHIPPING.deliveryDays}</strong> after successful payment
            verification.
          </p>
          <p>
            Delivery times may vary depending on the customer&apos;s location and the courier service. Deliveries to
            remote areas may take additional time.
          </p>

          <h2 id="tracking">5. Courier and tracking</h2>
          <p>
            Once an order has been dispatched, Lzzy Tech will share the courier information and tracking number with the
            customer through their provided contact details.
          </p>
          <p>
            Customers can use the tracking number on the relevant courier company&apos;s website to check their shipment
            status.
          </p>

          <h2 id="delivery-attempts">6. Delivery attempts</h2>
          <p>Delivery attempts are handled according to the courier company&apos;s own policies.</p>
          <p>
            If the customer is unavailable at the time of delivery, the courier may attempt delivery again. After repeated
            unsuccessful attempts, the parcel may be returned to Lzzy Tech.
          </p>

          <h2 id="delays">7. Shipping delays</h2>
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

          <h2 id="contact">8. Contact us</h2>
          <p>
            For any shipping-related questions, reach out via our <Link href="/contact">Contact</Link> page.
          </p>
        </div>
      </div>
    </>
  );
}
