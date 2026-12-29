import type { WooProduct } from "@/types/woo";

/*
 * Product-card badges are shown only when they are true (client card rules, R5). Nothing here invents data:
 *   Bestseller  the product has the WooCommerce product tag "bestseller" (set by the store team; the store has no
 *               sales figures to rank by). WooCommerce: Products → Tags → add "bestseller" to the product.
 *   New         published within the last NEW_PRODUCT_DAYS days (the product's own publish date).
 *   Discount    a real sale price below the regular price (lib/price discountPercent).
 *   Only N left stock at or below the product's low-stock threshold (lib/stock).
 * There is no "Sold out" badge: sold-out products are not listed (lib/api isListed).
 */
export const NEW_PRODUCT_DAYS = 30;
export const BESTSELLER_TAG = "bestseller";

const DAY_MS = 86_400_000;

export function isNewProduct(product: Pick<WooProduct, "date_created">, now = Date.now()): boolean {
  const created = Date.parse(product.date_created);
  if (!Number.isFinite(created)) return false;
  const age = now - created;
  return age >= 0 && age <= NEW_PRODUCT_DAYS * DAY_MS;
}

export function isBestseller(product: Pick<WooProduct, "tags">): boolean {
  return product.tags.some((tag) => tag.slug === BESTSELLER_TAG);
}
