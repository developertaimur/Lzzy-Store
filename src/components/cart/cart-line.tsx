"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import type { CartLine as Line } from "@/lib/use-cart";
import { cn } from "@/lib/cn";
import { formatPKR, isOnSale, getRegularPrice } from "@/lib/price";
import { maxPurchasable, getStockState } from "@/lib/stock";
import { useCartStore } from "@/store/cart-store";
import { toast } from "@/store/toast-store";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { ProductImage } from "@/components/product/product-image";

/** Removes a line and offers "Undo" in an aria-live toast. */
export function removeWithUndo(productId: number, name: string) {
  const { items, remove, restore } = useCartStore.getState();
  const index = items.findIndex((i) => i.productId === productId);
  const item = items[index];
  if (!item) return;
  remove(productId);
  toast(`Removed ${name}.`, { action: { label: "Undo", onClick: () => restore(item, index) } }, 6000);
}

/** One cart row: image, name, unit price, stepper (capped at stock), line total, remove. */
export function CartLineRow({ line, compact = false, onNavigate }: { line: Line; compact?: boolean; onNavigate?: () => void }) {
  const setQuantity = useCartStore((s) => s.setQuantity);
  const { product } = line;
  const max = Math.max(line.quantity, maxPurchasable(product));
  const low = getStockState(product) === "low";
  const href = `/product/${product.slug}`;

  return (
    <li className="flex gap-3 py-4 sm:gap-4">
      <Link
        href={href}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden="true"
        className={cn("relative shrink-0 overflow-hidden rounded-[10px]", compact ? "size-20" : "size-20 sm:size-28")}
      >
        <ProductImage
          src={product.images[0]?.src ?? ""}
          alt=""
          category={product.categories[0]?.slug}
          sizes="112px"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-muted">{product.brands[0]?.name}</p>
            <Link href={href} onClick={onNavigate} className="line-clamp-2 text-sm font-semibold leading-snug hover:text-olive">
              {product.name}
            </Link>
          </div>
          <p className="price shrink-0 text-sm sm:text-base">{formatPKR(line.lineTotal)}</p>
        </div>
        <p className="mt-0.5 text-xs text-muted tabular-nums">
          {formatPKR(line.unitPrice)} each
          {isOnSale(product) && <s className="ml-1.5">{formatPKR(getRegularPrice(product))}</s>}
          {low && <span className="ml-2 text-sale">Only {product.stock_quantity} left</span>}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <QuantityStepper
            size="sm"
            value={line.quantity}
            max={max}
            onChange={(q) => setQuantity(product.id, q)}
            label={`Quantity for ${product.name}`}
          />
          <button
            type="button"
            onClick={() => removeWithUndo(product.id, product.name)}
            className="inline-flex min-h-tap items-center gap-1.5 rounded-pill px-2 text-xs font-semibold text-ink transition-colors hover:text-sale"
            aria-label={`Remove ${product.name} from cart`}
          >
            <Trash2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            <span className={compact ? "sr-only" : "hidden sm:inline"}>Remove</span>
          </button>
        </div>
      </div>
    </li>
  );
}
