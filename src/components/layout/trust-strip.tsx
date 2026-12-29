import { BadgeCheck, Landmark, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import { TRUST_ITEMS } from "@/config/home";
import { cn } from "@/lib/cn";

const ICONS: Record<(typeof TRUST_ITEMS)[number]["id"], LucideIcon> = {
  delivery: Truck,
  payment: Landmark,
  warranty: ShieldCheck,
  genuine: BadgeCheck,
};

/**
 * Four store promises under the hero (client homepage reference, R5): Bright Cyan icon, bold title, short line,
 * with thin dividers between them from 1024px. Two columns on phones.
 */
export function TrustStrip({ className }: { className?: string }) {
  return (
    <section aria-label="Why shop with Lzzy Tech" className={cn("border-b border-line bg-surface", className)}>
      <ul className="container-page grid grid-cols-2 gap-x-4 gap-y-6 py-6 lg:grid-cols-4 lg:gap-0 lg:py-7" data-anim="reveal">
        {TRUST_ITEMS.map((item) => {
          const Icon = ICONS[item.id];
          return (
            <li
              key={item.id}
              className="flex flex-col gap-3 sm:flex-row sm:items-center lg:justify-center lg:border-l lg:border-line lg:px-6 lg:first:border-l-0"
              data-anim-item
            >
              <span className="icon-tile">
                <Icon aria-hidden="true" className="h-5.5 w-5.5" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block font-display text-sm font-bold sm:text-base">{item.title}</span>
                <span className="mt-0.5 block text-sm text-muted">{item.body}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
