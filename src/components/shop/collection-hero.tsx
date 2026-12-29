import type { ReactNode } from "react";
import { backgroundSrc } from "@/lib/backgrounds";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";

/**
 * Category page banner (client category reference, R5): a rounded Charcoal banner, identical in both themes, with the
 * breadcrumb, a Bright Cyan label, the white category title, its description and the real product count.
 * Background: the client's dark RGB abstract image (slot "categoryBanner", lib/backgrounds.ts), with a charcoal
 * fade on the left so the white text stays readable; until the file is supplied the banner is plain Charcoal.
 */
export function CollectionHero({
  eyebrow,
  title,
  description,
  count,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  count?: number;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const image = backgroundSrc("categoryBanner");
  return (
    <div className="container-page pt-4 lg:pt-6">
      <section className="relative isolate overflow-hidden rounded-card-lg bg-charcoal text-white">
        {image && (
          <>
            <div aria-hidden="true" className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: `url("${image}")` }} />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-charcoal/90 via-charcoal/60 to-charcoal/10" />
          </>
        )}
        <div className="px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
          <Breadcrumbs items={crumbs} onDark />
          <p className="eyebrow mt-5 text-accent lg:mt-8">{eyebrow}</p>
          <h1 className="mt-2 text-2xl text-white sm:text-3xl lg:text-4xl">{title}</h1>
          {description && <p className="mt-3 max-w-xl text-base text-white lg:text-lg">{description}</p>}
          {count !== undefined && (
            <p className="mt-5 inline-flex items-center gap-2 rounded-pill border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white">
              <span aria-hidden="true" className="size-1.5 rounded-pill bg-accent" />
              {count} {count === 1 ? "product" : "products"}
            </p>
          )}
          {children}
        </div>
      </section>
    </div>
  );
}
