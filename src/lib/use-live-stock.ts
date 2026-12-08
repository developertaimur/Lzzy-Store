"use client";

import { useEffect, useState } from "react";
import type { WooProduct } from "@/types/woo";
import { getStock, type StockInfo } from "./api";
import { STOCK_SIM_EVENT } from "./stock-simulator";

type Stocked = Pick<WooProduct, "id" | "stock_quantity" | "stock_status">;

/**
 * Starts from the server-rendered stock, then re-checks on mount and whenever the demo stock simulator changes.
 * WooCommerce: stock comes fresh with each page view; the Store API returns it with the product.
 */
export function useLiveStock(product: Stocked): StockInfo & { checked: boolean } {
  const [info, setInfo] = useState<StockInfo & { checked: boolean }>({
    id: product.id,
    stock_quantity: product.stock_quantity,
    stock_status: product.stock_status,
    checked: false,
  });

  useEffect(() => {
    let cancelled = false;
    const refresh = async () => {
      const [fresh] = await getStock([product.id]);
      if (!cancelled && fresh) setInfo({ ...fresh, checked: true });
    };
    void refresh();
    window.addEventListener(STOCK_SIM_EVENT, refresh);
    return () => {
      cancelled = true;
      window.removeEventListener(STOCK_SIM_EVENT, refresh);
    };
  }, [product.id]);

  return info;
}

/**
 * Same as useLiveStock for a list (bundle, wishlist): returns the products with fresh stock merged in.
 * Keyed on the ids, so a new array with the same products does not refetch.
 */
export function useLiveStocks<T extends Stocked>(products: T[]): T[] {
  const [fresh, setFresh] = useState<Map<number, StockInfo>>(() => new Map());
  const key = products.map((p) => p.id).join(",");

  useEffect(() => {
    if (!key) return;
    let cancelled = false;
    const ids = key.split(",").map(Number);
    const refresh = async () => {
      const stock = await getStock(ids);
      if (!cancelled) setFresh(new Map(stock.map((s) => [s.id, s])));
    };
    void refresh();
    window.addEventListener(STOCK_SIM_EVENT, refresh);
    return () => {
      cancelled = true;
      window.removeEventListener(STOCK_SIM_EVENT, refresh);
    };
  }, [key]);

  return products.map((p) => {
    const info = fresh.get(p.id);
    return info ? { ...p, stock_quantity: info.stock_quantity, stock_status: info.stock_status } : p;
  });
}
