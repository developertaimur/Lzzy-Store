import type { WooProduct } from "@/types/woo";
import { isBestseller, isNewProduct } from "@/lib/badges";
import { cn } from "@/lib/cn";
import { discountPercent } from "@/lib/price";
import { getStockState } from "@/lib/stock";

type BadgeProduct = Pick<
  WooProduct,
  "regular_price" | "sale_price" | "stock_quantity" | "stock_status" | "low_stock_amount" | "tags" | "date_created"
>;

// One line each; a little smaller on phones so "Only N left" fits beside the heart on a two-column card.
const badge = "inline-flex items-center whitespace-nowrap rounded-pill px-2 py-1 text-[11px] font-bold leading-none sm:px-2.5 sm:text-xs";

/**
 * Bestseller, New, discount and "Only N left" labels in the top-left of a product image, each only when it is true
 * (rules in lib/badges.ts). Never "Sold out": sold-out products are not listed.
 */
export function ProductBadges({ product, className }: { product: BadgeProduct; className?: string }) {
  const off = discountPercent(product);
  const low = getStockState(product) === "low";
  const best = isBestseller(product);
  const fresh = isNewProduct(product);
  if (!off && !low && !best && !fresh) return null;
  return (
    <div className={cn("pointer-events-none absolute left-2.5 top-2.5 z-10 flex flex-wrap items-start gap-1.5", className)}>
      {best && <span className={cn(badge, "bg-accent text-accent-ink")}>Bestseller</span>}
      {fresh && <span className={cn(badge, "bg-blue text-white")}>New</span>}
      {off > 0 && <span className={cn(badge, "bg-purple text-white tabular-nums")}>−{off}%</span>}
      {low && (
        <span className={cn(badge, "gap-1 bg-surface text-sale shadow-sm sm:gap-1.5")}>
          <span aria-hidden="true" className="size-1.5 rounded-pill bg-sale" />
          Only {product.stock_quantity} left
        </span>
      )}
    </div>
  );
}
