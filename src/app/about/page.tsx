import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Landmark, PackageCheck, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { SHIPPING, SITE } from "@/config/site";
import { CITIES } from "@/config/cities";
import { getProducts, getReviews } from "@/lib/api";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About us",
  description: "Lzzy Tech is a small Karachi team selling keyboards, mice, headsets and monitors we would use ourselves, delivered across Pakistan.",
  path: "/about",
});

const VALUES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Sparkles,
    title: "Chosen, not listed",
    body: "We stock a short range and use it first. If we would not keep it on our own desks, it does not go on the site.",
  },
  {
    icon: PackageCheck,
    title: "Honest stock",
    body: "The number on the page is what is on our shelf. If something sells out while you check out, we tell you before you order.",
  },
  {
    icon: Landmark,
    title: "Simple, checked payments",
    body: "Pay by bank transfer and send your receipt on WhatsApp. A real person verifies every payment before your order is dispatched.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty handled here",
    body: "Claims come to us in Karachi, not a form that disappears abroad.",
  },
];

const STEPS = [
  "We shortlist products people in Pakistan actually ask us for, at prices that make sense here.",
  "We use each one for at least two weeks: long work days, long game nights, travel in a backpack.",
  "We check the importer, the warranty terms and how quickly we can replace a faulty unit.",
  "Only then does it get photos, honest specs and a place in the shop.",
];

export default async function AboutPage() {
  const [{ total }, reviews] = await Promise.all([getProducts({ perPage: 1 }), getReviews()]);
  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
  const stats = [
    { value: String(total), label: "products, each one tested" },
    // No brand count: customers do not browse by brand (client request). "2–5 working days" → "2–5".
    { value: SHIPPING.deliveryDays.split(" ")[0], label: "working days to deliver" },
    { value: `${CITIES.length}+`, label: "cities we deliver to" },
    { value: average.toFixed(1), label: "average review rating" },
  ];

  return (
    <>
      <PageIntro
        crumbs={[{ label: "About" }]}
        eyebrow={`About ${SITE.name}`}
        title="A small shop for people who care about their setup."
        lead="Lzzy Tech started in Karachi with a simple idea: sell the keyboards, mice and headsets we would buy ourselves, describe them honestly, and deliver them anywhere in Pakistan."
      />

      <section aria-labelledby="about-numbers" className="container-page py-12 lg:py-16">
        <h2 id="about-numbers" className="sr-only">
          Lzzy Tech in numbers
        </h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4" data-anim="reveal">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end border-t border-line pt-4" data-anim-item>
              <dt className="text-sm text-muted">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold tracking-heading tabular-nums lg:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="about-values" className="bg-surface py-12 lg:py-20">
        <div className="container-page">
          <p className="eyebrow">What we promise</p>
          <h2 id="about-values" className="mt-2 max-w-xl text-xl lg:text-2xl">
            {SITE.tagline} Four things we will not compromise on.
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-anim="reveal">
            {VALUES.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-card bg-bg p-5 lg:p-6" data-anim-item>
                <Icon aria-hidden="true" className="h-6 w-6 text-olive" strokeWidth={1.5} />
                <h3 className="mt-4 text-lg">{title}</h3>
                <p className="mt-2 text-sm text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-process" className="container-page grid gap-8 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <p className="eyebrow">How a product gets in</p>
          <h2 id="about-process" className="mt-2 text-xl lg:text-2xl">
            Two weeks on our desks before it reaches yours
          </h2>
          <p className="mt-3 max-w-md text-muted">
            It is slower than listing everything a distributor offers. It is also why our replacement rate stays low and our
            reviews stay honest.
          </p>
        </div>
        <ol className="space-y-6" data-anim="reveal">
          {STEPS.map((step, index) => (
            <li key={step} className="flex gap-4" data-anim-item>
              <span
                aria-hidden="true"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-pill border border-line font-display text-sm font-bold tabular-nums"
              >
                {index + 1}
              </span>
              <p className="pt-1.5">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page pb-20">
        <div className="flex flex-col gap-6 rounded-card bg-charcoal p-6 text-ivory sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl text-ivory lg:text-2xl">Ready to upgrade your desk?</h2>
            <p className="mt-2 text-ivory-muted">Browse the range, or ask us to pick for your budget.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/shop" className="btn btn-on-dark">
              Shop all products
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn border border-charcoal-line text-ivory hover:border-ivory/60">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
