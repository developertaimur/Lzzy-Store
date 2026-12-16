import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { FAQ_GROUPS } from "@/config/faq";
import { whatsappLink } from "@/config/site";
import { JsonLd } from "@/components/ui/json-ld";
import { PageIntro } from "@/components/ui/page-intro";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description: "Bank transfer payment, delivery times and charges, warranty, returns and stock questions, answered.",
  path: "/faq",
});

/** Native <details> accordion: works without JavaScript, keyboard and screen-reader friendly by default. */
export default function FaqPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "FAQ" }]}
        eyebrow="Help"
        title="Frequently asked questions"
        lead="Short answers about paying, delivery, warranty and stock. Still unsure? We reply on WhatsApp within working hours."
      />

      <div className="container-page grid gap-10 pb-20 pt-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:pt-14">
        <nav aria-label="FAQ topics" className="lg:sticky lg:top-[calc(var(--lz-header-h)+2rem)] lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {FAQ_GROUPS.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="inline-flex min-h-tap items-center rounded-pill border border-line px-4 text-sm transition-colors hover:border-ink/40 lg:border-0 lg:px-0 lg:text-muted lg:hover:text-ink"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-3xl">
          {FAQ_GROUPS.map((group) => (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-title`}
              className="scroll-mt-[calc(var(--lz-header-h)+1.5rem)] pb-10 last:pb-0"
            >
              <h2 id={`${group.id}-title`} className="text-xl">
                {group.title}
              </h2>
              <div className="mt-3 border-t border-line">
                {group.items.map((item) => (
                  <details key={item.q} className="group border-b border-line">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-base font-bold [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <Plus
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45"
                        strokeWidth={1.75}
                      />
                    </summary>
                    <p className="max-w-2xl pb-5 pr-9 text-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}

          <div className="mt-12 flex flex-col gap-4 rounded-card bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="font-display font-bold">Did not find your answer?</p>
              <p className="mt-1 text-sm text-muted">
                Message us, or see our <Link href="/shipping" className="link-underline">shipping policy</Link> and{" "}
                <Link href="/returns" className="link-underline">return policy</Link>.
              </p>
            </div>
            <a
              href={whatsappLink("Hi Lzzy Tech! I have a question that is not in the FAQ:")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline shrink-0"
            >
              <WhatsAppIcon className="h-4.5 w-4.5 text-[#1F8F4E] dark:text-[#5BC489]" />
              Ask on WhatsApp
              <span className="sr-only">(opens WhatsApp)</span>
            </a>
          </div>
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_GROUPS.flatMap((group) =>
            group.items.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          ),
        }}
      />
    </>
  );
}
