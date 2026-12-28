import type { WooProduct } from "@/types/woo";
import { cn } from "@/lib/cn";
import { discountPercent } from "@/lib/price";
import { getStockState } from "@/lib/stock";

type BadgeProduct = Pick<WooProduct, "regular_price" | "sale_price" | "stock_quantity" | "stock_status" | "low_stock_amount">;

/** Sale %, low stock and sold-out labels, stacked in the top-left of a product image. */
export function ProductBadges({ product, className }: { product: BadgeProduct; className?: string }) {
  const off = discountPercent(product);
  const stock = getStockState(product);
  if (!off && stock === "in") return null;
  return (
    <div className={cn("pointer-events-none absolute left-3 top-3 z-10 flex flex-col items-start gap-1.5", className)}>
      {stock === "out" ? (
        <span className="rounded-pill bg-ink px-2.5 py-1 text-xs font-bold text-bg">Sold out</span>
      ) : (
        off > 0 && <span className="rounded-pill bg-sale px-2.5 py-1 text-xs font-bold text-bg tabular-nums">−{off}%</span>
      )}
      {stock === "low" && (
        <span className="rounded-pill bg-bg/90 px-2.5 py-1 text-xs font-semibold text-ink">
          Only {product.stock_quantity} left
        </span>
      )}
    </div>
  );
}
