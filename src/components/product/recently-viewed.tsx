"use client";

import { useEffect, useState } from "react";
import type { WooProduct } from "@/types/woo";
import { getProductsByIds, isListed } from "@/lib/api";
import { useRecentlyViewedStore } from "@/store/recently-viewed-store";
import { ProductRail } from "./product-rail";

/** Records the current product and shows the visitor's other recently viewed products (this browser only). */
export function RecentlyViewed({ currentId }: { currentId: number }) {
  const [products, setProducts] = useState<WooProduct[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const store = useRecentlyViewedStore;
      // Make sure the saved list is loaded before adding to it, or the add would be overwritten.
      if (!store.persist.hasHydrated()) await store.persist.rehydrate();
      if (cancelled) return;
      const previous = store.getState().ids.filter((id) => id !== currentId).slice(0, 4);
      store.getState().add(currentId);
      // A rail is a listing, so sold-out products are left out (lib/api isListed).
      const list = previous.length ? (await getProductsByIds(previous)).filter(isListed) : [];
      if (!cancelled) setProducts(list);
    })();
    return () => {
      cancelled = true;
    };
  }, [currentId]);

  return <ProductRail title="Recently viewed" products={products} />;
}
