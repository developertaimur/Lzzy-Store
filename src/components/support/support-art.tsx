import type { LucideIcon } from "lucide-react";
import { BadgeCheck, FileText, Headset, Lock, MapPin, MessageCircle, Package, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { cn } from "@/lib/cn";

export type SupportArtKind = "shipping" | "terms" | "privacy" | "returns" | "contact";

/** One main icon per page plus a small badge icon (PDF 12.2: parcel, document check, shield lock, return parcel, headset). */
const ART: Record<SupportArtKind, { main: LucideIcon; badge: LucideIcon }> = {
  shipping: { main: Truck, badge: MapPin },
  terms: { main: FileText, badge: BadgeCheck },
  privacy: { main: ShieldCheck, badge: Lock },
  returns: { main: Package, badge: RefreshCw },
  contact: { main: Headset, badge: MessageCircle },
};

/**
 * The restrained illustration on the right of a support page intro, drawn from palette shapes and line icons
 * (no stock artwork). Decorative only, so it is hidden from screen readers.
 */
export function SupportArt({ kind, className }: { kind: SupportArtKind; className?: string }) {
  const { main: Main, badge: Badge } = ART[kind];
  return (
    <div aria-hidden="true" className={cn("relative size-56 shrink-0 lg:size-64", className)}>
      <div className="absolute inset-6 rounded-full bg-linear-to-br from-accent/30 to-purple/30 blur-2xl dark:from-accent/20 dark:to-purple/20" />
      <div className="absolute left-1 top-6 size-11 rotate-12 rounded-xl bg-purple/15 dark:bg-purple/25" />
      <div className="absolute inset-8 flex rotate-3 items-center justify-center rounded-[2rem] border border-white bg-linear-to-br from-white to-cool shadow-card dark:border-charcoal-line dark:from-surface-2 dark:to-surface">
        <Main className="size-24 -rotate-3 text-blue dark:text-link lg:size-28" strokeWidth={1.25} />
      </div>
      <div className="absolute bottom-5 right-2 flex size-16 -rotate-6 items-center justify-center rounded-2xl bg-accent text-charcoal shadow-soft lg:size-[4.5rem]">
        <Badge className="size-8" strokeWidth={2} />
      </div>
    </div>
  );
}
