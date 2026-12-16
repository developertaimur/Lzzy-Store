import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/config/site";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: `What ${SITE.name} collects when you browse or order, how we use and protect it, who we share it with and your privacy rights.`,
  path: "/privacy",
});

/** Client copy: requirment/Privacy Policy.docx. WordPress: Settings → Privacy page. */
export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Privacy policy" }]}
        eyebrow="Legal"
        title="Privacy policy"
        lead="Your privacy matters to us. This Privacy Policy explains what information Lzzy Tech collects, how we use it, and how we protect your personal information when you visit or place an order through our website."
        meta="Last updated 17 December 2026"
      />

      <div className="container-page pb-20 pt-10 lg:pt-14">
        <div className="prose-lz max-w-3xl">
          <h2 id="information-we-collect">1. Information we collect</h2>
          <p>We may collect the following information when you use our website or place an order:</p>
          <ul>
            <li>
              <strong>Contact information:</strong> your name, phone number, and email address.
            </li>
            <li>
              <strong>Order and delivery information:</strong> your shipping address, city, province, and order history.
            </li>
            <li>
              <strong>Payment information:</strong> payment receipts and transaction details shared with us for payment
              verification.
            </li>
            <li>
              <strong>Usage information:</strong> basic website analytics and information about how visitors interact
              with our website.
            </li>
          </ul>

          <h2 id="how-we-use">2. How we use your information</h2>
          <p>We use your information to:</p>
          <ul>
            <li>Process and deliver your orders.</li>
            <li>Contact you regarding order confirmations, delivery updates, and other order-related matters.</li>
            <li>Verify payments and confirm transactions.</li>
            <li>Respond to customer inquiries and provide support.</li>
            <li>Improve our products, website, and overall shopping experience.</li>
          </ul>

          <h2 id="payment-information">3. Payment information</h2>
          <p>Lzzy Tech currently accepts payments through Bank Transfer.</p>
          <p>Customers may be required to share their payment receipt through WhatsApp for manual payment verification.</p>
          <p>
            We use the provided payment information only for order verification, payment confirmation, and related
            business purposes.
          </p>

          <h2 id="sharing">4. Sharing your information</h2>
          <p>We only share customer information when necessary to provide our services. This may include:</p>
          <ul>
            <li>
              <strong>Courier companies:</strong> sharing your name, phone number, and delivery address to deliver your
              order.
            </li>
            <li>
              <strong>Banks and payment providers:</strong> sharing relevant transaction information when required for
              payment verification.
            </li>
            <li>
              <strong>Service providers:</strong> sharing necessary information with services that help us operate and
              maintain our website.
            </li>
          </ul>
          <p>We do not sell customers&apos; personal information to third parties.</p>

          <h2 id="cookies">5. Cookies</h2>
          <p>Our website may use cookies to improve your browsing experience. These cookies help us:</p>
          <ul>
            <li>Keep your shopping cart and website session working.</li>
            <li>Remember certain browsing preferences.</li>
            <li>Understand website traffic and improve website performance through analytics, where enabled.</li>
          </ul>
          <p>
            You can manage or disable cookies through your browser settings. However, some website features may not
            work properly if essential cookies are disabled.
          </p>

          <h2 id="data-security">6. Data security</h2>
          <p>We take reasonable measures to protect customer information from unauthorized access, misuse, or disclosure.</p>
          <p>
            Our website uses secure HTTPS connections to help protect information during transmission. We also take
            appropriate steps to maintain the security of customer and order information.
          </p>

          <h2 id="data-retention">7. Data retention</h2>
          <p>
            We retain customer information and order records for as long as necessary to fulfil orders, provide customer
            support, maintain business records, and meet applicable legal requirements.
          </p>

          <h2 id="your-rights">8. Your privacy rights</h2>
          <p>You may contact us to:</p>
          <ul>
            <li>Request access to your personal information.</li>
            <li>Request correction of incorrect information.</li>
            <li>Request deletion of your personal information, where applicable.</li>
          </ul>
          <p>Some information may need to be retained for order records, business purposes, or legal requirements.</p>

          <h2 id="contact">9. Contact us</h2>
          <p>
            For any privacy questions, reach out via our <Link href="/contact">Contact</Link> page.
          </p>
          <p>
            Lzzy Tech reserves the right to update this Privacy Policy when necessary. Any changes will be published on
            this page.
          </p>
        </div>
      </div>
    </>
  );
}
