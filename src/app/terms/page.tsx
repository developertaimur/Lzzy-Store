import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/config/site";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms and conditions",
  description: `The terms for ordering from ${SITE.name}: products, prices, bank transfer payment, orders, shipping, returns and your responsibilities.`,
  path: "/terms",
});

/** Client copy: requirment/Terms and conditions.docx. WordPress: WooCommerce → Settings → Advanced → Terms page. */
export default function TermsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Terms and conditions" }]}
        eyebrow="Legal"
        title="Terms and conditions"
        lead="Welcome to Lzzy Tech. By accessing or using our website and placing an order, you agree to the following Terms & Conditions. Please read them carefully before making a purchase."
        meta="Last updated 17 December 2026"
      />

      <div className="container-page pb-20 pt-10 lg:pt-14">
        <div className="prose-lz max-w-3xl">
          <h2 id="general">1. General terms</h2>
          <ul>
            <li>By using our website, you agree to follow these Terms &amp; Conditions.</li>
            <li>You must provide accurate and complete information when placing an order.</li>
            <li>Lzzy Tech reserves the right to update these terms whenever necessary.</li>
          </ul>

          <h2 id="products">2. Products and information</h2>
          <ul>
            <li>We try our best to display accurate product descriptions, images, specifications, and prices.</li>
            <li>Product availability may change without prior notice.</li>
            <li>We reserve the right to correct product descriptions, pricing, or listing errors.</li>
          </ul>

          <h2 id="pricing-payments">3. Pricing and payments</h2>
          <ul>
            <li>All product prices are displayed in Pakistani Rupees (PKR), unless stated otherwise.</li>
            <li>Lzzy Tech currently accepts payments through Bank Transfer only.</li>
            <li>Cash on Delivery (COD) is not available.</li>
            <li>Customers must complete the payment before their order can be processed and dispatched.</li>
            <li>
              Customers must share their payment receipt through our provided WhatsApp link for manual payment
              verification.
            </li>
            <li>Orders will remain pending until payment has been successfully verified.</li>
            <li>Delivery charges, where applicable, will be displayed separately during checkout.</li>
          </ul>

          <h2 id="orders">4. Orders and confirmation</h2>
          <ul>
            <li>Placing an order through our website does not automatically confirm payment.</li>
            <li>Customers are responsible for providing accurate contact and delivery information.</li>
            <li>Orders are processed after successful payment verification.</li>
            <li>
              Lzzy Tech reserves the right to review or cancel orders in cases of incorrect information, payment issues,
              or product unavailability.
            </li>
            <li>
              Order confirmations and updates may be communicated through the contact details provided by the customer.
            </li>
          </ul>

          <h2 id="shipping">5. Shipping and delivery</h2>
          <ul>
            <li>Orders will be processed after successful payment verification.</li>
            <li>Customers must provide accurate delivery information when placing an order.</li>
            <li>
              Delivery charges, estimated delivery times, and shipping conditions are explained in our{" "}
              <Link href="/shipping">Shipping Policy</Link>.
            </li>
            <li>Delivery timelines may vary depending on the customer&apos;s location and courier service.</li>
            <li>
              Customers should review our <Link href="/shipping">Shipping Policy</Link> for complete delivery
              information.
            </li>
          </ul>

          <h2 id="returns">6. Returns, replacements and refunds</h2>
          <ul>
            <li>
              All returns, replacements, and refund requests are subject to our <Link href="/returns">Return Policy</Link>.
            </li>
            <li>Customers should review the Return Policy before placing an order.</li>
            <li>
              Return eligibility, warranty exclusions, replacement conditions, and refund procedures are explained in our
              Return Policy.
            </li>
          </ul>

          <h2 id="customer-responsibilities">7. Customer responsibilities</h2>
          <p>Customers are responsible for:</p>
          <ul>
            <li>Providing accurate personal and delivery information.</li>
            <li>Making payments through the bank account details provided by Lzzy Tech.</li>
            <li>Sharing valid payment receipts for verification.</li>
            <li>Using the website for lawful purposes.</li>
            <li>Not attempting to misuse, disrupt, or damage the website or its services.</li>
          </ul>

          <h2 id="intellectual-property">8. Intellectual property</h2>
          <p>
            All website content, including logos, branding, images, text, graphics, and design elements, belongs to Lzzy
            Tech or its respective owners.
          </p>
          <p>
            You may not copy, reproduce, distribute, or use our content for commercial purposes without prior permission.
          </p>

          <h2 id="liability">9. Limitation of liability</h2>
          <p>
            Lzzy Tech makes reasonable efforts to maintain accurate website information and reliable services. However,
            we cannot guarantee uninterrupted website availability or that all information will always be error-free.
          </p>
          <p>
            Nothing in these Terms &amp; Conditions limits any rights or protections available to customers under
            applicable consumer-protection laws.
          </p>

          <h2 id="changes">10. Changes to these terms</h2>
          <p>Lzzy Tech reserves the right to modify or update these Terms &amp; Conditions when necessary.</p>
          <p>
            Any updates will be published on this page. Continued use of our website after changes means you acknowledge
            the updated terms.
          </p>

          <h2 id="contact">11. Contact us</h2>
          <p>
            For any questions or concerns regarding these Terms &amp; Conditions, reach out via our{" "}
            <Link href="/contact">Contact</Link> page.
          </p>
        </div>
      </div>
    </>
  );
}
