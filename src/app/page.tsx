import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/config/site";

/*
 * TEMPORARY (Phase 1): a design-foundation preview so tokens can be checked in both themes.
 * Replaced by the full home page (hero, categories, featured, deals, …) in Phase 7.
 */

const SWATCHES = [
  { name: "bg", className: "bg-bg", light: "#FFFFFF", dark: "#1A1B19" },
  { name: "surface", className: "bg-surface", light: "#F5F3EE", dark: "#232522" },
  { name: "surface-2", className: "bg-surface-2", light: "#EFEEE8", dark: "#2C2E2A" },
  { name: "ink", className: "bg-ink", light: "#252724", dark: "#F5F3EE" },
  { name: "muted", className: "bg-muted", light: "#6E7068", dark: "#A3A59B" },
  { name: "line", className: "bg-line", light: "#E6E3DB", dark: "#3A3C37" },
  { name: "olive", className: "bg-olive", light: "#767A5A", dark: "#8E9370" },
  { name: "sale", className: "bg-sale", light: "#9A4A3A", dark: "#C2715F" },
  { name: "success", className: "bg-success", light: "#4F6B45", dark: "#8BA57F" },
];

const TYPE_SCALE = [
  { size: "72", className: "text-4xl" },
  { size: "48", className: "text-3xl" },
  { size: "32", className: "text-2xl" },
  { size: "24", className: "text-xl" },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-charcoal text-ivory">
        <div className="container-page py-16 sm:py-20 lg:py-28">
          <p className="eyebrow text-olive-on-dark">Computer accessories · Pakistan</p>
          <h1 className="mt-4 text-2xl leading-[1.05] tracking-tightest sm:text-3xl lg:text-4xl">
            Your Setup.
            <br />
            <span className="text-olive-on-dark">Your Standard.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-ivory-muted sm:text-lg">{SITE.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn btn-on-dark">
              Shop all products <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/deals" className="btn border border-ivory/30 text-ivory hover:border-ivory">
              See deals
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-12 lg:py-20" aria-labelledby="foundation-title">
        <p className="eyebrow">Foundation preview</p>
        <h2 id="foundation-title" className="mt-2 text-xl sm:text-2xl">
          Design tokens
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Temporary page for the Phase 1 check. Use the moon/sun icon in the header to compare the light and dark
          themes. The full home page arrives in Phase 7.
        </p>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SWATCHES.map((swatch) => (
            <li key={swatch.name} className="overflow-hidden rounded-card border border-line">
              <div className={`h-16 ${swatch.className}`} />
              <div className="p-3">
                <p className="font-display text-sm font-bold">{swatch.name}</p>
                <p className="text-xs text-muted tabular-nums">
                  <span className="dark:hidden">{swatch.light}</span>
                  <span className="hidden dark:inline">{swatch.dark}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 [&>*]:min-w-0">
          <div>
            <h3 className="text-lg">Type scale · Manrope</h3>
            <ul className="mt-4 space-y-3">
              {TYPE_SCALE.map((step) => (
                <li key={step.size} className="flex items-baseline gap-4 overflow-hidden border-b border-line pb-3">
                  <span className="w-8 shrink-0 text-xs text-muted tabular-nums">{step.size}</span>
                  <span className={`min-w-0 truncate font-display font-extrabold tracking-tightest ${step.className}`}>
                    Lzzy Tech
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-lg">18 · DM Sans body large. Considered gear for everyday setups.</p>
            <p className="mt-2 text-base">16 · DM Sans body. Delivered across Pakistan, paid on delivery.</p>
            <p className="mt-2 text-sm text-muted">14 · Small print and meta text.</p>
            <p className="price mt-4 text-xl">
              Rs 24,900 <span className="ml-2 text-base font-medium text-muted line-through">Rs 27,900</span>{" "}
              <span className="ml-1 text-sm text-sale">−11%</span>
            </p>
          </div>

          <div>
            <h3 className="text-lg">Buttons, pills and cards</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" className="btn btn-primary">
                Add to cart
              </button>
              <button type="button" className="btn btn-olive">
                Buy now
              </button>
              <button type="button" className="btn btn-outline">
                Order on WhatsApp
              </button>
              <button type="button" className="btn btn-primary" disabled>
                Out of stock
              </button>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-pill bg-olive px-3 py-1 text-xs font-bold text-olive-ink">Only 3 left</span>
              <span className="rounded-pill bg-sale px-3 py-1 text-xs font-bold text-white dark:text-charcoal">
                −11%
              </span>
              <span className="rounded-pill border border-line px-3 py-1 text-xs font-bold text-muted">
                Out of stock
              </span>
              <span className="rounded-pill bg-success/15 px-3 py-1 text-xs font-bold text-success">In stock</span>
            </div>
            <div className="mt-6 rounded-card border border-line bg-surface p-5 transition-shadow duration-200 hover:shadow-soft">
              <p className="eyebrow">Card</p>
              <p className="mt-2 font-display text-lg font-bold">14px radius, 1px line border</p>
              <p className="mt-1 text-sm text-muted">Soft shadow appears on hover only.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
