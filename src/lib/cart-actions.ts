import type { WooProduct } from "@/types/woo";
import { useCartStore } from "@/store/cart-store";
import { toast } from "@/store/toast-store";
import { useUiStore } from "@/store/ui-store";
import { maxPurchasable } from "./stock";

const openCart = () => useUiStore.getState().open("cart");

export type CartProduct = Pick<WooProduct, "id" | "name" | "stock_quantity" | "stock_status" | "low_stock_amount">;

/** Fired after a successful add, for the fly-to-cart animation. `detail.source` is the clicked element. */
export const CART_ADD_EVENT = "lzzy:cart-add";
export type CartAddDetail = { productId: number; quantity: number; source?: HTMLElement | null };

/**
 * Adds up to `quantity` units, never more than the stock allows (counting what is already in the cart).
 * Announces the result in a toast (aria-live). Returns the number of units actually added.
 * WooCommerce: Store API `POST /cart/add-item` (it applies the same stock rule server-side).
 */
export function addToCart(product: CartProduct, quantity = 1, source?: HTMLElement | null): number {
  const { items, add } = useCartStore.getState();
  const inCart = items.find((item) => item.productId === product.id)?.quantity ?? 0;
  const max = maxPurchasable(product);
  const addable = Math.max(0, Math.min(quantity, max - inCart));

  if (addable === 0) {
    toast(max === 0 ? `${product.name} is out of stock.` : `You already have all ${max} available in your cart.`, {
      tone: "error",
      action: max === 0 ? undefined : { label: "View cart", onClick: openCart },
    });
    return 0;
  }

  add(product.id, addable);
  toast(
    addable < quantity
      ? `Only ${addable} more could be added. That is all the stock we have.`
      : `${product.name} added to your cart.`,
    { tone: "success", action: { label: "View cart", onClick: openCart } },
  );
  window.dispatchEvent(
    new CustomEvent<CartAddDetail>(CART_ADD_EVENT, { detail: { productId: product.id, quantity: addable, source } }),
  );
  return addable;
}
