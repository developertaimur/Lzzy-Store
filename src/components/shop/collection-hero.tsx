import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";

/** Charcoal header band for category, brand and deals pages (identical in both themes). */
export function CollectionHero({
  eyebrow,
  title,
  description,
  count,
  crumbs,
  decoration,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  count?: number;
  crumbs: Crumb[];
  /** Large, faint graphic on the right (category icon, brand initial). */
  decoration?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal text-ivory">
      {decoration && (
        <div aria-hidden="true" className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 text-charcoal-line sm:right-8 lg:right-16">
          {decoration}
        </div>
      )}
      <div className="container-page relative py-8 lg:py-14">
        <Breadcrumbs items={crumbs} onDark />
        <p className="eyebrow mt-6 text-olive-on-dark lg:mt-10">{eyebrow}</p>
        <h1 className="mt-2 text-2xl text-ivory sm:text-3xl lg:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-xl text-base text-ivory-muted lg:text-lg">{description}</p>}
        {count !== undefined && (
          <p className="mt-4 text-sm text-ivory-muted">
            {count} {count === 1 ? "product" : "products"}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
