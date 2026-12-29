import type { ReactNode } from "react";
import { Info, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * One numbered policy section as a white card (PDF 12.1): a small cyan or purple icon container on the left,
 * the numbered heading and the client's exact wording on the right. The icon is a visual aid only.
 * On phones the icon sits beside the heading and the text uses the full card width.
 * `children` is long-form text (styled by .prose-lz); `after` takes blocks with their own layout, such as the
 * shipping steps, and follows the text.
 */
export function SupportSection({
  id,
  number,
  title,
  icon: Icon,
  tone = "cyan",
  className,
  children,
  after,
}: {
  /** Anchor id on the heading, kept from the earlier pages so deep links still work. */
  id: string;
  number: number;
  title: string;
  icon: LucideIcon;
  tone?: "cyan" | "purple";
  className?: string;
  children?: ReactNode;
  after?: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        // content-start: when a grid row makes the card taller than its text, the space goes below, not between rows.
        "card grid grid-cols-[auto_minmax(0,1fr)] content-start items-center gap-x-4 gap-y-3 p-5 sm:items-start sm:gap-x-5 sm:p-7",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("icon-tile sm:row-span-2 sm:size-12", tone === "purple" && "icon-tile-purple")}>
        <Icon className="size-5 sm:size-6" strokeWidth={1.75} />
      </span>
      <h2 id={id} className="scroll-mt-[calc(var(--lz-header-h)+1.5rem)] text-lg text-pretty sm:pt-2.5 sm:text-xl">
        {number}. {title}
      </h2>
      <div className="col-span-2 sm:col-span-1 sm:col-start-2">
        {children && <div className="prose-lz">{children}</div>}
        {after}
      </div>
    </section>
  );
}

/** Highlighted line inside a support card (an existing sentence of the policy, shown as a note). */
export function SupportNote({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p className={cn("flex gap-2.5 rounded-xl border border-purple/20 bg-purple/6 px-4 py-3 text-sm", className)}>
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-purple-fg" strokeWidth={2} />
      <span>{children}</span>
    </p>
  );
}
