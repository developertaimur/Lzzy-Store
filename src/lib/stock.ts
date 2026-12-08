import type { WooProduct } from "@/types/woo";

export type StockState = "in" | "low" | "out";

type Stocked = Pick<WooProduct, "stock_quantity" | "stock_status" | "low_stock_amount">;

/**
 * out: no units or marked out of stock · low: at or below the low-stock threshold (5) · in: otherwise.
 * WooCommerce: Inventory tab → "Low stock threshold".
 */
export function getStockState(product: Stocked): StockState {
  if (product.stock_quantity <= 0 || product.stock_status === "outofstock") return "out";
  if (product.stock_quantity <= product.low_stock_amount) return "low";
  return "in";
}

/** How many units can be bought right now. */
export function maxPurchasable(product: Stocked): number {
  return getStockState(product) === "out" ? 0 : Math.max(0, product.stock_quantity);
}

/** Clamp a requested quantity to what is available (never below 1 when anything is available). */
export function clampQuantity(requested: number, product: Stocked): number {
  const max = maxPurchasable(product);
  if (max === 0) return 0;
  return Math.min(Math.max(1, Math.floor(requested)), max);
}

export function stockLabel(product: Stocked): string {
  const state = getStockState(product);
  if (state === "out") return "Out of stock";
  if (state === "low") return `Only ${product.stock_quantity} left`;
  return "In stock";
}
