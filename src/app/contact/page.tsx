import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, SITE, SOCIALS, whatsappLink } from "@/config/site";
import { SupportIntro } from "@/components/support/support-intro";
import { ContactForm } from "@/components/ui/contact-form";
import { JsonLd } from "@/components/ui/json-ld";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact us",
  description: `WhatsApp, call or email Lzzy Tech in ${CONTACT.city}. ${CONTACT.hours}.`,
  path: "/contact",
});

/**
 * Layout: PDF "Lzzy Tech Redesign", 12.2 E. Contact details on the left with WhatsApp as the main action (Electric
 * Blue card, Bright Cyan icon), the existing form on the right. Phone, email, hours, address, form fields,
 * validation and the WhatsApp number are unchanged (src/config/site.ts).
 */
export default function ContactPage() {
  return (
    <>
      <SupportIntro
        crumbs={[{ label: "Contact" }]}
        eyebrow="Support"
        title="Talk to a "
        highlight="real person"
        lead="Questions about a product, an order or a warranty claim? WhatsApp is the fastest way to reach us. We reply within working hours, usually the same day."
        art="contact"
      />

      <div className="container-page grid gap-6 pb-20 pt-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-8 lg:pt-12">
        <div className="space-y-4">
          <a
            href={whatsappLink("Hi Lzzy Tech! I have a question:")}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-card-lg bg-blue p-5 text-white shadow-[0_14px_30px_-16px_rgb(37_99_235/0.8)] transition-colors hover:bg-primary-hover sm:p-6"
          >
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-pill bg-accent text-charcoal">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg font-bold">Chat on WhatsApp</span>
              <span className="block text-sm text-white">{CONTACT.whatsappDisplay} · fastest reply</span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={2}
            />
            <span className="sr-only">(opens WhatsApp)</span>
          </a>

          <ul className="card divide-y divide-line">
            <ContactRow icon={Phone} title="Call us">
              <a href={CONTACT.phoneHref} className="inline-flex min-h-tap items-center link-underline">
                {CONTACT.phoneDisplay}
              </a>
            </ContactRow>
            <ContactRow icon={Mail} title="Email">
              <a href={`mailto:${CONTACT.email}`} className="inline-flex min-h-tap items-center break-words link-underline">
                <span>
                  {CONTACT.email.split("@")[0]}@<wbr />
                  {CONTACT.email.split("@")[1]}
                </span>
              </a>
            </ContactRow>
            <ContactRow icon={Clock} title="Hours">
              <p>{CONTACT.hours}</p>
              <p className="text-muted">Closed on Sundays and public holidays.</p>
            </ContactRow>
            <ContactRow icon={MapPin} title="Location">
              <address className="not-italic">{CONTACT.address}</address>
              <p className="text-muted">Delivering across Pakistan.</p>
            </ContactRow>
          </ul>

          <p className="px-1 text-sm">
            Looking for delivery times or returns? See our{" "}
            <Link href="/shipping" className="link-underline">
              shipping policy
            </Link>
            ,{" "}
            <Link href="/returns" className="link-underline">
              return policy
            </Link>{" "}
            or the{" "}
            <Link href="/faq" className="link-underline">
              FAQ
            </Link>
            .
          </p>
        </div>

        <section aria-labelledby="contact-form-title" className="card p-5 sm:p-8">
          <h2 id="contact-form-title" className="text-xl sm:text-2xl">
            Send us a message
          </h2>
          <p className="mb-6 mt-1 text-sm text-muted">All fields are required unless marked optional.</p>
          <ContactForm />
        </section>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ComputerStore",
          name: SITE.name,
          url: SITE.url,
          telephone: CONTACT.phoneHref.replace("tel:", ""),
          email: CONTACT.email,
          address: {
            "@type": "PostalAddress",
            addressLocality: CONTACT.city,
            addressCountry: "PK",
          },
          // Only profiles with a confirmed URL; YouTube and TikTok are added once the client sends theirs.
          sameAs: SOCIALS.flatMap((social) => (social.href ? [social.href] : [])),
          openingHours: "Mo-Sa 11:00-20:00",
          paymentAccepted: "Bank transfer",
          currenciesAccepted: "PKR",
        }}
      />
    </>
  );
}

function ContactRow({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 p-4 sm:p-5">
      <span aria-hidden="true" className="icon-tile">
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      <div className="min-w-0 text-sm">
        <p className="font-display font-bold">{title}</p>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  );
}
