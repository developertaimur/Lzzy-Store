import type { WooProduct } from "@/types/woo";
import { cn } from "@/lib/cn";
import { formatPKR, getPrice, getRegularPrice, isOnSale } from "@/lib/price";

/** Current price, plus the struck-through regular price when on sale. */
export function Price({
  product,
  className,
  size = "md",
}: {
  product: Pick<WooProduct, "regular_price" | "sale_price">;
  className?: string;
  size?: "sm" | "md" | "card" | "lg";
}) {
  const sale = isOnSale(product);
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-2", className)}>
      <span
        className={cn(
          "price",
          size === "sm" && "text-sm",
          size === "md" && "text-base",
          size === "card" && "text-base sm:text-lg",
          size === "lg" && "text-xl lg:text-2xl",
          sale && "text-sale",
        )}
      >
        {sale && <span className="sr-only">Sale price </span>}
        {formatPKR(getPrice(product))}
      </span>
      {sale && (
        <s className={cn("tabular-nums text-muted", size === "lg" ? "text-base" : "text-xs")}>
          <span className="sr-only">Regular price </span>
          {formatPKR(getRegularPrice(product))}
        </s>
      )}
    </span>
  );
}
