import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, SITE } from "@/config/site";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: `What ${SITE.name} collects when you order, why, and how long we keep it.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Privacy policy" }]}
        eyebrow="Legal"
        title="Privacy policy"
        lead="We collect only what we need to deliver your order and answer your questions. We never sell your details."
        meta="Last updated 9 December 2026"
      />

      <div className="container-page pb-20 pt-10 lg:pt-14">
        <div className="prose-lz max-w-3xl">
          <p className="rounded-card bg-surface p-4 text-sm text-muted">
            Template text for this demo store. Have it reviewed before going live.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>
              <strong>When you order:</strong> your name, mobile number, delivery address, city and, if you give it,
              your email and order notes.
            </li>
            <li>
              <strong>When you contact us or ask to be notified:</strong> the details you type and your message.
            </li>
            <li>
              <strong>When you browse:</strong> basic, anonymous usage data (pages viewed, device type) to keep the site
              fast and working.
            </li>
          </ul>

          <h2>Stored in your browser</h2>
          <p>
            Your cart, wishlist, recently viewed products and theme choice are saved in your browser&apos;s local
            storage so they are still there next time. They are not sent to us until you place an order. Clearing your
            browser data removes them.
          </p>

          <h2>How we use it</h2>
          <ul>
            <li>To confirm, pack and deliver your order, and to contact you about it.</li>
            <li>To handle warranty claims and replacements.</li>
            <li>To send our newsletter, only if you subscribed. Every email has an unsubscribe link.</li>
          </ul>

          <h2>Who we share it with</h2>
          <p>
            Only our courier partners, who need your name, number and address to deliver. We do not sell or rent your
            data, and we do not share it for advertising.
          </p>

          <h2>How long we keep it</h2>
          <p>
            Order records are kept for as long as tax and warranty rules require (up to 3 years). Messages and
            notification requests are deleted once handled.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask to see, correct or delete your details at any time: email{" "}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or <Link href="/contact">contact us</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
