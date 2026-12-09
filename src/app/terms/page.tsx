import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, SITE } from "@/config/site";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms and conditions",
  description: `The terms for ordering from ${SITE.name}: prices, Cash on Delivery, stock, delivery, warranty and returns.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Terms and conditions" }]}
        eyebrow="Legal"
        title="Terms and conditions"
        lead="The plain-language rules for buying from us. By placing an order you agree to them."
        meta="Last updated 9 December 2026"
      />

      <div className="container-page pb-20 pt-10 lg:pt-14">
        <div className="prose-lz max-w-3xl">
          <p className="rounded-card bg-surface p-4 text-sm text-muted">
            Template text for this demo store. Have it reviewed before going live.
          </p>

          <h2>Prices</h2>
          <p>
            All prices are in Pakistani rupees (PKR) and include applicable taxes. Delivery is shown separately at
            checkout. We may change prices at any time, but never on an order you have already placed.
          </p>

          <h2>Orders and confirmation</h2>
          <p>
            Placing an order is an offer to buy. It is accepted when we confirm it by phone or WhatsApp. We may decline
            an order, for example if the item has sold out or the delivery details cannot be confirmed; you are not
            charged in that case.
          </p>

          <h2>Payment</h2>
          <p>Cash on Delivery is the only payment method. Please have the exact amount ready for the rider.</p>

          <h2>Stock</h2>
          <p>
            Stock shown on the site is live but can change between viewing and ordering. If an item sells out after you
            order, we tell you before dispatch and you choose to wait, swap or cancel.
          </p>

          <h2>Delivery, replacement and returns</h2>
          <p>
            Delivery times, the 7-day replacement policy and change-of-mind returns are described on the{" "}
            <Link href="/shipping-returns">shipping and returns</Link> page, which forms part of these terms.
          </p>

          <h2>Warranty</h2>
          <p>
            Products carry the warranty shown on their product page, handled by {SITE.name} in Lahore. Warranty does not
            cover physical damage, liquid damage, misuse or unauthorised repairs.
          </p>

          <h2>Brands and product information</h2>
          <p>
            Brand names and product names belong to their owners. We describe products as accurately as we can; small
            differences in colour or packaging may occur.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or{" "}
            <Link href="/contact">our contact page</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
