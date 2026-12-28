import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";

/**
 * Graphite header band for category pages (identical in both themes). Text only: the large category
 * icon that used to sit on the right was removed in Revision 4, so the right side stays plain Graphite.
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
  return (
    <section className="bg-charcoal text-white">
      <div className="container-page py-8 lg:py-14">
        <Breadcrumbs items={crumbs} onDark />
        <p className="eyebrow mt-6 text-olive-on-dark lg:mt-10">{eyebrow}</p>
        <h1 className="mt-2 text-2xl text-white sm:text-3xl lg:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-xl text-base text-white lg:text-lg">{description}</p>}
        {count !== undefined && (
          <p className="mt-4 text-sm font-semibold text-white">
            {count} {count === 1 ? "product" : "products"}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
