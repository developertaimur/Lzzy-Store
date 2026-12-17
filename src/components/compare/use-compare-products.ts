"use client";

import { useEffect, useState } from "react";
import type { WooProduct } from "@/types/woo";
import { getProductsByIds } from "@/lib/api";
import { useLiveStocks } from "@/lib/use-live-stock";

/**
 * The products behind the selected ids, in selection order, with fresh stock. `loaded` turns true once the current
 * ids have been fetched (ids that no longer exist in the catalogue are simply dropped).
 */
export function useCompareProducts(ids: number[]): { products: WooProduct[]; loaded: boolean } {
  const key = ids.join(",");
  const [state, setState] = useState<{ key: string; list: WooProduct[] }>({ key: "", list: [] });

  useEffect(() => {
    if (!key) return;
    let cancelled = false;
    void getProductsByIds(key.split(",").map(Number)).then((list) => {
      if (!cancelled) setState({ key, list });
    });
    return () => {
      cancelled = true;
    };
  }, [key]);

  // Removing a product needs no refetch: keep what is already loaded, in the current order.
  const byId = new Map(state.list.map((p) => [p.id, p]));
  const loaded = !key || state.key === key || ids.every((id) => byId.has(id));
  const list = ids.map((id) => byId.get(id)).filter((p): p is WooProduct => Boolean(p));
  return { products: useLiveStocks(list), loaded };
}
