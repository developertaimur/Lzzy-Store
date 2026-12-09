import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, SHIPPING, whatsappLink } from "@/config/site";
import { formatPKR } from "@/lib/price";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shipping and returns",
  description: `Delivery in ${SHIPPING.deliveryDays} across Pakistan, free over ${formatPKR(SHIPPING.freeDeliveryThreshold)}. Cash on Delivery, 7-day replacement and local warranty.`,
  path: "/shipping-returns",
});

const DELIVERY_TIMES = [
  { area: "Lahore", time: "Next working day (orders confirmed before 2 pm)" },
  { area: "Karachi, Islamabad, Rawalpindi, Faisalabad, Multan", time: "2–3 working days" },
  { area: "Other cities", time: "3–5 working days" },
  { area: "Remote areas (northern areas, AJK, interior Balochistan)", time: "5–7 working days" },
];

export default function ShippingReturnsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Shipping and returns" }]}
        eyebrow="Help"
        title="Shipping and returns"
        lead={`Delivery anywhere in Pakistan, paid in cash at your door. Free over ${formatPKR(SHIPPING.freeDeliveryThreshold)}.`}
        meta="Last updated 9 December 2026"
      />

      <div className="container-page pb-20 pt-10 lg:pt-14">
        <div className="prose-lz max-w-3xl">
          <h2 id="delivery">Delivery</h2>
          <p>
            Delivery costs a flat <strong>{formatPKR(SHIPPING.deliveryFee)}</strong> anywhere in Pakistan, and is{" "}
            <strong>free on orders above {formatPKR(SHIPPING.freeDeliveryThreshold)}</strong>. We call or WhatsApp you to
            confirm every order before it is dispatched, then send the courier tracking number.
          </p>
          <table>
            <caption className="sr-only">Typical delivery times by area</caption>
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">Typical delivery time</th>
              </tr>
            </thead>
            <tbody>
              {DELIVERY_TIMES.map((row) => (
                <tr key={row.area}>
                  <td>{row.area}</td>
                  <td>{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>Times are counted from confirmation and exclude Sundays and public holidays.</p>

          <h2 id="cod">Cash on Delivery</h2>
          <ul>
            <li>Pay the rider in cash when the parcel arrives. There is nothing to pay in advance.</li>
            <li>Couriers do not allow opening the parcel before payment. Please record a short unboxing video.</li>
            <li>If you refuse a confirmed order at the door without a reason, we may ask for advance payment next time.</li>
          </ul>

          <h2 id="replacement">7-day replacement</h2>
          <p>
            If an item arrives faulty, damaged or not as described, tell us within <strong>7 days of delivery</strong>.
            We arrange the pickup and send a replacement at no cost to you. If it is out of stock, you choose a refund
            or a different product.
          </p>
          <ol>
            <li>
              Message us on{" "}
              <a href={whatsappLink("Hi Lzzy Tech! I need a replacement for order LZ-")} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>{" "}
              with your order number and a photo or short video of the problem.
            </li>
            <li>Pack the item with its box and all accessories.</li>
            <li>Our courier collects it; the replacement ships once we receive it, usually within 2 working days.</li>
          </ol>

          <h2 id="returns">Change of mind</h2>
          <p>
            Unopened items in their original seal can be returned within 7 days of delivery. You pay the return delivery;
            we refund the item price by bank transfer or JazzCash/Easypaisa within 5 working days of receiving it. Opened
            items can be returned only if faulty.
          </p>

          <h2 id="warranty">Warranty</h2>
          <p>
            Most products carry a 1 year local warranty; the exact period is shown on each product page. Warranty covers
            manufacturing faults, not physical or liquid damage. Claims are handled by us at {CONTACT.address}. You can
            drop the item at the shop or we arrange a pickup.
          </p>

          <h2 id="questions">Questions</h2>
          <p>
            See the <Link href="/faq">FAQ</Link>, or <Link href="/contact">contact us</Link>. We reply {CONTACT.hours.toLowerCase()}.
          </p>
        </div>
      </div>
    </>
  );
}
