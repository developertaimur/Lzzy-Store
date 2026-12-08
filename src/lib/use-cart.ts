"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { WooProduct } from "@/types/woo";
import { useCartStore, type CartItem } from "@/store/cart-store";
import { deliveryFeeFor, getProductsByIds } from "./api";
import { getPrice } from "./price";
import { STOCK_SIM_EVENT } from "./stock-simulator";

export type CartLine = { product: WooProduct; quantity: number; unitPrice: number; lineTotal: number };

const subscribeHydration = (callback: () => void) => useCartStore.persist.onFinishHydration(callback);

/** True once the persisted cart has been loaded from localStorage (false on the server). */
export function useCartHydrated(): boolean {
  return useSyncExternalStore(
    subscribeHydration,
    () => useCartStore.persist.hasHydrated(),
    () => false,
  );
}

/**
 * Cart lines joined with fresh product data (name, price, stock) from src/lib/api.ts, plus totals.
 * `ready` is false until both the stored cart and the product data are loaded, so UIs can show a skeleton
 * instead of flashing "Your cart is empty".
 */
export function useCart() {
  const hydrated = useCartHydrated();
  const items = useCartStore((s) => s.items);
  const [products, setProducts] = useState<Map<number, WooProduct>>(new Map());
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const idsKey = items.map((i) => i.productId).join(",");

  useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;
    const load = async () => {
      const ids = idsKey ? idsKey.split(",").map(Number) : [];
      const list = ids.length ? await getProductsByIds(ids) : [];
      if (cancelled) return;
      setProducts(new Map(list.map((p) => [p.id, p])));
      setLoadedKey(idsKey);
    };
    void load();
    window.addEventListener(STOCK_SIM_EVENT, load);
    return () => {
      cancelled = true;
      window.removeEventListener(STOCK_SIM_EVENT, load);
    };
  }, [hydrated, idsKey]);

  return useMemo(() => {
    const lines: CartLine[] = items.flatMap((item: CartItem) => {
      const product = products.get(item.productId);
      if (!product) return [];
      const unitPrice = getPrice(product);
      return [{ product, quantity: item.quantity, unitPrice, lineTotal: unitPrice * item.quantity }];
    });
    const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
    const deliveryFee = deliveryFeeFor(subtotal);
    const ready = hydrated && (items.length === 0 || loadedKey === idsKey || lines.length === items.length);
    return {
      ready,
      items,
      lines,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
    };
  }, [hydrated, items, products, loadedKey, idsKey]);
}
