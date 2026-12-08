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

/**
 * Adds one of each product (bundle / wishlist "add all"), respecting stock, with a single summary toast.
 * Returns how many products were added.
 */
export function addManyToCart(products: CartProduct[], source?: HTMLElement | null): number {
  const { add } = useCartStore.getState();
  let added = 0;
  const skipped: string[] = [];
  for (const product of products) {
    const inCart = useCartStore.getState().items.find((i) => i.productId === product.id)?.quantity ?? 0;
    if (maxPurchasable(product) - inCart >= 1) {
      add(product.id, 1);
      added += 1;
    } else {
      skipped.push(product.name);
    }
  }
  if (added > 0) {
    toast(
      `${added} ${added === 1 ? "item" : "items"} added to your cart.${skipped.length ? ` ${skipped.length} could not be added (stock).` : ""}`,
      { tone: "success", action: { label: "View cart", onClick: openCart } },
    );
    window.dispatchEvent(new CustomEvent<CartAddDetail>(CART_ADD_EVENT, { detail: { productId: products[0].id, quantity: added, source } }));
  } else {
    toast("Those items are out of stock or already in your cart at the maximum.", { tone: "error" });
  }
  return added;
}
