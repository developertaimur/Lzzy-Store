import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SITE } from "@/config/site";
import { cn } from "@/lib/cn";
import { JsonLd } from "./json-ld";

export type Crumb = { label: string; href?: string };

/** Visible breadcrumb trail plus BreadcrumbList JSON-LD. The last crumb is the current page. */
export function Breadcrumbs({ items, className, onDark = false }: { items: Crumb[]; className?: string; onDark?: boolean }) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
        <ol className="flex flex-wrap items-center gap-x-1 gap-y-1">
          {trail.map((crumb, index) => {
            const last = index === trail.length - 1;
            return (
              <li key={`${crumb.label}-${index}`} className="flex min-w-0 items-center gap-1">
                {crumb.href && !last ? (
                  <Link
                    href={crumb.href}
                    className={cn(
                      // The ::after extends the tap area to 44px tall without changing the layout.
                      "relative rounded-sm py-1 transition-colors after:absolute after:-inset-x-1.5 after:-inset-y-2",
                      onDark ? "text-white decoration-olive-on-dark underline-offset-4 hover:underline" : "text-muted hover:text-ink",
                    )}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current={last ? "page" : undefined} className={cn("truncate py-1 font-semibold", onDark ? "text-white" : "text-ink")}>
                    {crumb.label}
                  </span>
                )}
                {!last && (
                  <ChevronRight
                    aria-hidden="true"
                    className={cn("h-3.5 w-3.5 shrink-0", onDark ? "text-white" : "text-muted")}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            ...(crumb.href ? { item: new URL(crumb.href, SITE.url).toString() } : {}),
          })),
        }}
      />
    </>
  );
}
