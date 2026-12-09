import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, SITE, whatsappLink } from "@/config/site";
import { ContactForm } from "@/components/ui/contact-form";
import { JsonLd } from "@/components/ui/json-ld";
import { PageIntro } from "@/components/ui/page-intro";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact us",
  description: `WhatsApp, call or visit Lzzy Tech in Lahore. ${CONTACT.hours}.`,
  path: "/contact",
});

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`;

export default function ContactPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact"
        title="Talk to a real person"
        lead="Questions about a product, an order or a warranty claim? WhatsApp is the fastest way to reach us. We reply within working hours, usually the same day."
      />

      <div className="container-page grid gap-12 pb-20 pt-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:pt-14">
        <div>
          <a
            href={whatsappLink("Hi Lzzy Tech! I have a question:")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-card bg-charcoal p-5 text-ivory transition-colors hover:bg-charcoal-2 sm:p-6"
          >
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-pill bg-[#1C7A45] text-white">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-display text-lg font-bold">Chat on WhatsApp</span>
              <span className="block text-sm text-ivory-muted">{CONTACT.whatsappDisplay} · fastest reply</span>
            </span>
            <span className="sr-only">(opens WhatsApp)</span>
          </a>

          <ul className="mt-6 divide-y divide-line rounded-card border border-line">
            <ContactRow icon={<Phone className="h-5 w-5" strokeWidth={1.5} />} title="Call us">
              <a href={CONTACT.phoneHref} className="inline-flex min-h-tap items-center link-underline">
                {CONTACT.phoneDisplay}
              </a>
            </ContactRow>
            <ContactRow icon={<Mail className="h-5 w-5" strokeWidth={1.5} />} title="Email">
              <a href={`mailto:${CONTACT.email}`} className="inline-flex min-h-tap items-center break-all link-underline">
                {CONTACT.email}
              </a>
            </ContactRow>
            <ContactRow icon={<Clock className="h-5 w-5" strokeWidth={1.5} />} title="Hours">
              <p>{CONTACT.hours}</p>
              <p className="text-muted">Closed on Sundays and public holidays.</p>
            </ContactRow>
            <ContactRow icon={<MapPin className="h-5 w-5" strokeWidth={1.5} />} title="Visit the shop">
              <address className="not-italic">{CONTACT.address}</address>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-tap items-center link-underline"
              >
                Open in Google Maps
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </ContactRow>
          </ul>

          <p className="mt-6 text-sm text-muted">
            Looking for delivery times or the replacement policy? See{" "}
            <Link href="/shipping-returns" className="link-underline">
              shipping and returns
            </Link>{" "}
            or the{" "}
            <Link href="/faq" className="link-underline">
              FAQ
            </Link>
            .
          </p>
        </div>

        <section aria-labelledby="contact-form-title">
          <h2 id="contact-form-title" className="text-xl">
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
            streetAddress: CONTACT.address,
            addressLocality: "Lahore",
            addressCountry: "PK",
          },
          openingHours: "Mo-Sa 11:00-20:00",
          paymentAccepted: "Cash",
          currenciesAccepted: "PKR",
        }}
      />
    </>
  );
}

function ContactRow({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 p-4 sm:p-5">
      <span aria-hidden="true" className="mt-0.5 text-olive">
        {icon}
      </span>
      <div className="min-w-0 text-sm">
        <p className="font-display font-bold">{title}</p>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  );
}
