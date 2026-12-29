import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { SupportSection } from "./support-section";

export type PolicySection = {
  /** Heading anchor, kept from the earlier pages. */
  id: string;
  title: string;
  icon: LucideIcon;
  tone?: "cyan" | "purple";
  /** The client's wording for this section, unchanged. */
  body: ReactNode;
  /** Full-width blocks under the text (see SupportSection). */
  after?: ReactNode;
  /** Two-column grid only: span both columns. */
  wide?: boolean;
};

/**
 * Shipping, terms and privacy: numbered cards stacked in one column, with a sticky "On this page" list beside
 * them on wide screens so long policies are easy to scan (PDF 12.1, content layout and readability).
 */
export function PolicySections({ sections }: { sections: PolicySection[] }) {
  return (
    <div className="container-page pb-20 pt-8 lg:pt-12 xl:grid xl:grid-cols-[minmax(0,56rem)_minmax(0,1fr)] xl:items-start xl:gap-12">
      <div className="space-y-4 sm:space-y-5">
        {sections.map((section, index) => (
          <SupportSection
            key={section.id}
            id={section.id}
            number={index + 1}
            title={section.title}
            icon={section.icon}
            tone={section.tone}
            after={section.after}
          >
            {section.body}
          </SupportSection>
        ))}
      </div>
      <nav
        aria-label="On this page"
        className="card sticky top-[calc(var(--lz-header-h)+1.5rem)] hidden max-w-xs p-5 xl:block"
      >
        <p className="eyebrow">On this page</p>
        <ol className="mt-3 space-y-0.5 text-sm">
          {sections.map((section, index) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="flex min-h-9 items-center gap-2 rounded-lg px-2 font-semibold text-muted transition-colors hover:bg-surface-2 hover:text-ink"
              >
                <span className="w-5 shrink-0 text-accent-fg tabular-nums">{index + 1}.</span>
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

/** Return policy: a balanced two-column card grid on desktop, one column on mobile (PDF 12.2 D). */
export function PolicyGrid({ sections }: { sections: PolicySection[] }) {
  return (
    <div className="container-page grid gap-4 pb-20 pt-8 sm:gap-5 lg:grid-cols-2 lg:pt-12">
      {sections.map((section, index) => (
        <SupportSection
          key={section.id}
          id={section.id}
          number={index + 1}
          title={section.title}
          icon={section.icon}
          tone={section.tone}
          after={section.after}
          className={cn(section.wide && "lg:col-span-2")}
        >
          {section.body}
        </SupportSection>
      ))}
    </div>
  );
}
