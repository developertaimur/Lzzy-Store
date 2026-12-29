import type { ReactNode } from "react";
import { CalendarDays } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { backgroundStyle } from "@/lib/backgrounds";
import { SupportArt, type SupportArtKind } from "./support-art";

/**
 * Intro band for the five support pages (PDF 12.1): breadcrumb, SUPPORT or LEGAL label, heading with its last
 * words in Bright Cyan, short intro, the existing last-updated date, and the page illustration on the right.
 * The airy background slot (public/backgrounds/airy-gradient.*) shows when the file is supplied; until then the
 * band is a soft Off-White to Cool Gray gradient. Server component.
 */
export function SupportIntro({
  crumbs,
  eyebrow,
  title,
  highlight,
  lead,
  updated,
  art,
}: {
  crumbs: Crumb[];
  eyebrow: "Support" | "Legal";
  /** Start of the heading, e.g. "Shipping ". */
  title: string;
  /** End of the heading, shown in Bright Cyan, e.g. "policy". */
  highlight: string;
  lead: ReactNode;
  /** The page's existing date line, e.g. "Last updated 17 December 2026". Leave out where the page has none. */
  updated?: string;
  art: SupportArtKind;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-linear-to-br from-bg via-bg to-surface-2">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center dark:opacity-20" style={backgroundStyle("airy")} />
      <div className="container-page grid items-center gap-8 py-8 md:grid-cols-[minmax(0,1fr)_auto] lg:py-12">
        <div className="max-w-2xl">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow mt-6 lg:mt-8">{eyebrow}</p>
          <h1 className="mt-2 text-3xl text-balance sm:text-4xl lg:text-5xl">
            {title}
            <span className="text-accent-fg">{highlight}</span>
          </h1>
          <p className="mt-4 text-base lg:text-lg">{lead}</p>
          {updated && (
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-muted">
              <CalendarDays aria-hidden="true" className="size-4 text-accent-fg" strokeWidth={2} />
              {updated}
            </p>
          )}
        </div>
        <SupportArt kind={art} className="hidden md:block" />
      </div>
    </section>
  );
}
