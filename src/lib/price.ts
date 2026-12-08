import type { WooProduct } from "@/types/woo";

type Priced = Pick<WooProduct, "regular_price" | "sale_price">;

const pkr = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

/** `24900` → `"Rs 24,900"`. */
export function formatPKR(amount: number): string {
  return `Rs ${pkr.format(Math.round(amount))}`;
}

/** True when a sale price is set and lower than the regular price (WooCommerce rule). */
export function isOnSale(product: Priced): boolean {
  if (product.sale_price === "") return false;
  return Number(product.sale_price) < Number(product.regular_price);
}

/** The price the customer pays now. */
export function getPrice(product: Priced): number {
  return isOnSale(product) ? Number(product.sale_price) : Number(product.regular_price);
}

export function getRegularPrice(product: Priced): number {
  return Number(product.regular_price);
}

/** Whole-number discount, e.g. 11 for 11% off. 0 when not on sale. */
export function discountPercent(product: Priced): number {
  if (!isOnSale(product)) return 0;
  const regular = Number(product.regular_price);
  return Math.round(((regular - Number(product.sale_price)) / regular) * 100);
}

/** Rs saved on one unit. */
export function savingAmount(product: Priced): number {
  return isOnSale(product) ? Number(product.regular_price) - Number(product.sale_price) : 0;
}
