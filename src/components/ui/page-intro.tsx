import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";

/** White header band for content pages (about, contact, FAQ and the policy pages): Graphite text, Stone Gray divider. */
export function PageIntro({
  eyebrow,
  title,
  lead,
  crumbs,
  meta,
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  crumbs: Crumb[];
  /** Small line under the lead, e.g. "Last updated 1 December 2026". */
  meta?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section className={cn("border-b border-line bg-surface", className)}>
      <div className="container-page py-8 lg:py-14">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow mt-6 lg:mt-10">{eyebrow}</p>}
        <h1 className={cn("text-2xl sm:text-3xl", eyebrow ? "mt-2" : "mt-6 lg:mt-10")}>{title}</h1>
        {lead && <p className="mt-3 max-w-2xl text-base lg:text-lg">{lead}</p>}
        {meta && <p className="mt-4 text-sm text-muted">{meta}</p>}
        {children}
      </div>
    </section>
  );
}
