import type { Metadata } from "next";
import Link from "next/link";
import { Ban, Banknote, CalendarClock, ClipboardCheck, MessageCircle, PackageCheck, TriangleAlert, Video } from "lucide-react";
import { SITE } from "@/config/site";
import { PolicyGrid, type PolicySection } from "@/components/support/policy-sections";
import { SupportIntro } from "@/components/support/support-intro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Return policy",
  description: `When ${SITE.name} accepts return, replacement and refund claims: same-day reporting, the unboxing video, what is not covered, refunds and inspection.`,
  path: "/returns",
});

/**
 * Client copy: requirment/Return Policy.docx, wording unchanged (no change-of-mind returns). Layout: PDF
 * "Lzzy Tech Redesign", 12.2 D: two columns on desktop, the long sections across both. WordPress: a normal page,
 * linked from the footer and Support menu.
 */
const SECTIONS: PolicySection[] = [
  {
    id: "eligible-claims",
    title: "Eligible return claims",
    icon: PackageCheck,
    body: (
      <>
        <p>Customers may report a return or replacement claim in the following circumstances:</p>
        <ul>
          <li>The product is defective or faulty.</li>
          <li>The customer receives an incorrect product.</li>
          <li>The product is materially different from its description or specifications on our website.</li>
        </ul>
        <p>All claims are subject to inspection and approval by Lzzy Tech.</p>
      </>
    ),
  },
  {
    id: "reporting-timeframe",
    title: "Reporting timeframe",
    icon: CalendarClock,
    body: (
      <>
        <p>
          Customers must report any defective, incorrect, damaged, or materially misdescribed product on the{" "}
          <strong>same day the order is delivered</strong>.
        </p>
        <p>
          Customers should contact Lzzy Tech through the <Link href="/contact">Contact</Link> page to report an issue.
        </p>
      </>
    ),
  },
  {
    id: "unboxing-video",
    title: "Unboxing video requirement",
    icon: Video,
    tone: "purple",
    body: (
      <>
        <p>Customers are required to record a continuous, unedited video while opening their delivered parcel.</p>
        <p>The video should clearly show:</p>
        <ul>
          <li>The unopened parcel and its condition.</li>
          <li>The shipping label on the package.</li>
          <li>The complete unboxing process.</li>
          <li>The product and any visible damage, missing items, or incorrect contents.</li>
        </ul>
        <p>
          This video may be requested as supporting evidence when reporting damaged, defective, incorrect, or missing
          items.
        </p>
      </>
    ),
  },
  {
    id: "not-covered",
    title: "Conditions not covered",
    icon: TriangleAlert,
    tone: "purple",
    body: (
      <>
        <p>Return or replacement claims may not be accepted for issues caused by:</p>
        <ul>
          <li>Physical damage, burns, liquid damage, bent pins, or broken seals or stickers.</li>
          <li>Damage caused by power surges or an unsuitable power supply.</li>
          <li>Overclocking beyond manufacturer limits, flashed firmware, or unauthorized modifications.</li>
          <li>Normal wear and tear, such as keycap shine, fan noise over time, or cosmetic marks.</li>
          <li>
            Software problems, viruses, or data loss. Customers should back up their data before sending any device for
            inspection.
          </li>
          <li>Improper use, mishandling, or failure to follow manufacturer instructions.</li>
        </ul>
        <p>All products are subject to inspection before a claim is approved.</p>
      </>
    ),
  },
  {
    id: "change-of-mind",
    title: "No return for change of mind",
    icon: Ban,
    tone: "purple",
    wide: true,
    body: (
      <>
        <p>Returns or refunds are not accepted simply because a customer:</p>
        <ul className="sm:columns-2 sm:gap-x-10">
          <li>Changes their mind after purchasing.</li>
          <li>Does not like the product.</li>
          <li>Prefers another product or model.</li>
          <li>No longer wants the purchased item.</li>
        </ul>
        <p>
          This restriction does not apply to otherwise valid claims involving defective, incorrect, or materially
          misdescribed products.
        </p>
      </>
    ),
  },
  {
    id: "refunds",
    title: "Refund policy",
    icon: Banknote,
    wide: true,
    body: <p>Refunds are provided only for eligible claims approved by Lzzy Tech after inspection.</p>,
    after: (
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="prose-lz rounded-xl border border-line bg-bg p-4 sm:p-5 dark:bg-surface-2">
          <h3 id="refund-amount">Refund amount</h3>
          <p>
            If a refund is approved, the refund amount will be based on the original product price actually paid by the
            customer at the time of purchase.
          </p>
          <ul>
            <li>Only the product purchase price will be refunded.</li>
            <li>Original delivery charges are non-refundable.</li>
            <li>Changes in the product&apos;s current market price will not affect the refund amount.</li>
          </ul>
        </div>
        <div className="prose-lz rounded-xl border border-line bg-bg p-4 sm:p-5 dark:bg-surface-2">
          <h3 id="replacement-unavailable">When a replacement is unavailable</h3>
          <p>
            If a valid return or replacement claim is approved but the same product cannot be provided due to
            unavailability, Lzzy Tech will refund the original product purchase price, excluding delivery charges.
          </p>
          <p>Approved refunds will be processed through a mutually agreed payment method.</p>
        </div>
      </div>
    ),
  },
  {
    id: "inspection",
    title: "Inspection and approval",
    icon: ClipboardCheck,
    body: (
      <>
        <p>
          All return, replacement, and refund requests are subject to product inspection and verification by Lzzy Tech.
        </p>
        <p>
          Submitting a claim does not automatically guarantee approval. Customers may be asked to provide supporting
          evidence, including the unboxing video, to help verify the reported issue.
        </p>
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
          For any return or refund-related questions, reach out via our <Link href="/contact">Contact</Link> page.
        </p>
        <p className="rounded-xl border border-line bg-bg p-4 text-sm dark:bg-surface-2">
          <strong>Note:</strong> Nothing in this policy is intended to limit any rights customers may have under
          applicable consumer-protection laws.
        </p>
      </>
    ),
  },
];

export default function ReturnsPage() {
  return (
    <>
      <SupportIntro
        crumbs={[{ label: "Return policy" }]}
        eyebrow="Support"
        title="Return "
        highlight="policy"
        lead="At Lzzy Tech, we aim to ensure that every customer receives the correct product in proper condition. Please read our Return & Refund Policy carefully before placing an order."
        updated="Last updated 17 December 2026"
        art="returns"
      />
      <PolicyGrid sections={SECTIONS} />
    </>
  );
}
