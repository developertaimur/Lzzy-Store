import { BadgeCheck, Landmark, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import { TRUST_ITEMS } from "@/config/home";
import { cn } from "@/lib/cn";

const ICONS: Record<(typeof TRUST_ITEMS)[number]["id"], LucideIcon> = {
  delivery: Truck,
  payment: Landmark,
  warranty: ShieldCheck,
  genuine: BadgeCheck,
};

/** Four store promises (delivery, bank transfer, warranty, genuine products). Two columns on mobile, four from 1024px. */
export function TrustStrip({ className }: { className?: string }) {
  return (
    <section aria-label="Why shop with Lzzy Tech" className={cn("border-b border-line bg-surface", className)}>
      <ul className="container-page grid grid-cols-2 gap-x-4 gap-y-6 py-6 lg:grid-cols-4 lg:gap-8 lg:py-8" data-anim="reveal">
        {TRUST_ITEMS.map((item) => {
          const Icon = ICONS[item.id];
          return (
            <li key={item.id} className="flex flex-col gap-3 sm:flex-row sm:items-start" data-anim-item>
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-pill border border-line bg-bg text-olive">
                <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <span>
                <span className="block font-display text-sm font-bold">{item.title}</span>
                <span className="mt-0.5 block text-sm">{item.body}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
