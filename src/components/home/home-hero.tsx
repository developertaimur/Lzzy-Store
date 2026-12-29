import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { HERO } from "@/config/home";
import { backgroundStyle } from "@/lib/backgrounds";
import { ProductCollage } from "./product-collage";

/**
 * Homepage hero (client homepage reference, R5): an airy, light band with the headline, two actions and real product
 * photos. Background: the client's airy geometric gradient (slot "airy", lib/backgrounds.ts) as a soft decorative
 * layer; until the file is supplied the band is a plain Off-White to Soft Cool Gray wash (palette colours only).
 * Dark Mode turns the band charcoal. The photos are decorative (the headline carries the meaning), so alt is empty.
 */
export function HomeHero({ products }: { products: WooProduct[] }) {
  return (
    <section aria-labelledby="home-hero-title" className="relative isolate overflow-hidden border-b border-line bg-linear-to-br from-bg to-surface-2">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center dark:opacity-20" style={backgroundStyle("airy")} />
      <div className="container-page grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:py-16">
        <div data-anim="reveal">
          <p className="eyebrow text-ink" data-anim-item>
            {HERO.eyebrow}
          </p>
          <h1
            id="home-hero-title"
            className="mt-3 max-w-[15ch] text-[2.5rem] leading-[1.05] tracking-tightest sm:text-3xl lg:text-[3.5rem] lg:leading-[1.05]"
            data-anim-item
          >
            {HERO.title.before}
            <span className="text-accent-fg">{HERO.title.highlight}</span>
            {HERO.title.after}
          </h1>
          <p className="mt-4 max-w-md text-base lg:text-lg" data-anim-item>
            {HERO.body}
          </p>
          <div className="mt-7 flex flex-wrap gap-3" data-anim-item>
            <Link href={HERO.cta.href} className="btn btn-primary h-12 px-7" data-magnetic>
              {HERO.cta.label}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href={HERO.secondary.href}
              className="btn h-12 border-2 border-purple px-6 text-purple-fg hover:bg-purple hover:text-white"
            >
              {HERO.secondary.label}
            </Link>
          </div>
        </div>

        <ProductCollage products={products} priority className="max-w-[520px] lg:max-w-none" />
      </div>
    </section>
  );
}
