import type { Metadata } from "next";
import Link from "next/link";
import { Archive, Cookie, Landmark, Lock, MessageCircle, Settings, Share2, ShieldCheck, UserRound } from "lucide-react";
import { SITE } from "@/config/site";
import { PolicySections, type PolicySection } from "@/components/support/policy-sections";
import { SupportIntro } from "@/components/support/support-intro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: `What ${SITE.name} collects when you browse or order, how we use and protect it, who we share it with and your privacy rights.`,
  path: "/privacy",
});

/**
 * Client copy: requirment/Privacy Policy.docx, wording unchanged. Layout: PDF "Lzzy Tech Redesign", 12.2 C.
 * WordPress: Settings → Privacy page.
 */
const SECTIONS: PolicySection[] = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    icon: UserRound,
    body: (
      <>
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
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    icon: Settings,
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>Process and deliver your orders.</li>
          <li>Contact you regarding order confirmations, delivery updates, and other order-related matters.</li>
          <li>Verify payments and confirm transactions.</li>
          <li>Respond to customer inquiries and provide support.</li>
          <li>Improve our products, website, and overall shopping experience.</li>
        </ul>
      </>
    ),
  },
  {
    id: "payment-information",
    title: "Payment information",
    icon: Landmark,
    tone: "purple",
    body: (
      <>
        <p>Lzzy Tech currently accepts payments through Bank Transfer.</p>
        <p>Customers may be required to share their payment receipt through WhatsApp for manual payment verification.</p>
        <p>
          We use the provided payment information only for order verification, payment confirmation, and related
          business purposes.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Sharing your information",
    icon: Share2,
    body: (
      <>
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
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    icon: Cookie,
    tone: "purple",
    body: (
      <>
        <p>Our website may use cookies to improve your browsing experience. These cookies help us:</p>
        <ul>
          <li>Keep your shopping cart and website session working.</li>
          <li>Remember certain browsing preferences.</li>
          <li>Understand website traffic and improve website performance through analytics, where enabled.</li>
        </ul>
        <p>
          You can manage or disable cookies through your browser settings. However, some website features may not work
          properly if essential cookies are disabled.
        </p>
      </>
    ),
  },
  {
    id: "data-security",
    title: "Data security",
    icon: Lock,
    body: (
      <>
        <p>We take reasonable measures to protect customer information from unauthorized access, misuse, or disclosure.</p>
        <p>
          Our website uses secure HTTPS connections to help protect information during transmission. We also take
          appropriate steps to maintain the security of customer and order information.
        </p>
      </>
    ),
  },
  {
    id: "data-retention",
    title: "Data retention",
    icon: Archive,
    tone: "purple",
    body: (
      <p>
        We retain customer information and order records for as long as necessary to fulfil orders, provide customer
        support, maintain business records, and meet applicable legal requirements.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your privacy rights",
    icon: ShieldCheck,
    body: (
      <>
        <p>You may contact us to:</p>
        <ul>
          <li>Request access to your personal information.</li>
          <li>Request correction of incorrect information.</li>
          <li>Request deletion of your personal information, where applicable.</li>
        </ul>
        <p>Some information may need to be retained for order records, business purposes, or legal requirements.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    icon: MessageCircle,
    body: (
      <>
        <p>
          For any privacy questions, reach out via our <Link href="/contact">Contact</Link> page.
        </p>
        <p>
          Lzzy Tech reserves the right to update this Privacy Policy when necessary. Any changes will be published on
          this page.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <SupportIntro
        crumbs={[{ label: "Privacy policy" }]}
        eyebrow="Legal"
        title="Privacy "
        highlight="policy"
        lead="Your privacy matters to us. This Privacy Policy explains what information Lzzy Tech collects, how we use it, and how we protect your personal information when you visit or place an order through our website."
        updated="Last updated 17 December 2026"
        art="privacy"
      />
      <PolicySections sections={SECTIONS} />
    </>
  );
}
