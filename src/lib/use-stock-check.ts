"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useCartStore, type CartItem } from "@/store/cart-store";
import { getProductsByIds, getStock } from "./api";
import { STOCK_SIM_EVENT } from "./stock-simulator";

export type StockIssue = { productId: number; name: string; requested: number; available: number };

/** Compares the cart with fresh stock. One issue per line that cannot be fulfilled as is. */
export async function checkCartStock(items: CartItem[]): Promise<StockIssue[]> {
  if (items.length === 0) return [];
  const ids = items.map((i) => i.productId);
  const [stock, products] = await Promise.all([getStock(ids), getProductsByIds(ids)]);
  return items.flatMap((item) => {
    const info = stock.find((s) => s.id === item.productId);
    const available = !info || info.stock_status === "outofstock" ? 0 : Math.max(0, info.stock_quantity);
    if (item.quantity <= available) return [];
    const name = products.find((p) => p.id === item.productId)?.name ?? "An item";
    return [{ productId: item.productId, name, requested: item.quantity, available }];
  });
}

/** Applies the fresh stock to the cart: lower quantities, remove sold-out lines. */
export function acceptStockIssues(issues: StockIssue[]) {
  const { setQuantity } = useCartStore.getState();
  for (const issue of issues) setQuantity(issue.productId, issue.available);
}

/**
 * Re-checks stock when `active` becomes true and then every `intervalMs` while active.
 * WooCommerce does the same check when the cart loads and again at checkout (Store API returns errors).
 */
export function useStockCheck(active: boolean, intervalMs = 60_000) {
  const [issues, setIssues] = useState<StockIssue[]>([]);
  const [checking, setChecking] = useState(false);
  const runId = useRef(0);

  const check = useCallback(async () => {
    const id = ++runId.current;
    setChecking(true);
    const found = await checkCartStock(useCartStore.getState().items);
    if (id === runId.current) {
      setIssues(found);
      setChecking(false);
    }
    return found;
  }, []);

  useEffect(() => {
    if (!active) return;
    // Wait for the stored cart before the first check.
    const start = async () => {
      if (!useCartStore.persist.hasHydrated()) await useCartStore.persist.rehydrate();
      void check();
    };
    void start();
    const timer = window.setInterval(() => void check(), intervalMs);
    // Demo: the ?debugStock=1 simulator triggers an immediate re-check.
    const onSimulated = () => void check();
    window.addEventListener(STOCK_SIM_EVENT, onSimulated);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener(STOCK_SIM_EVENT, onSimulated);
    };
  }, [active, intervalMs, check]);

  // Issues that no longer apply (the shopper changed quantities) disappear on their own.
  const items = useCartStore((s) => s.items);
  const current = issues.filter((issue) => {
    const item = items.find((i) => i.productId === issue.productId);
    return item !== undefined && item.quantity > issue.available;
  });

  const accept = useCallback(() => {
    acceptStockIssues(current);
    setIssues([]);
  }, [current]);

  return { issues: current, checking, check, accept };
}
