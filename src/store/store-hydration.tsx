"use client";

import { useEffect } from "react";
import { useCartStore } from "./cart-store";
import { useCompareStore } from "./compare-store";
import { useNotifyStore } from "./notify-store";
import { useRecentlyViewedStore } from "./recently-viewed-store";
import { useWishlistStore } from "./wishlist-store";

/**
 * Loads persisted stores from localStorage after the first client render,
 * so server HTML and hydration match (no hydration warnings).
 */
export function StoreHydration() {
  useEffect(() => {
    void useCartStore.persist.rehydrate();
    void useWishlistStore.persist.rehydrate();
    void useRecentlyViewedStore.persist.rehydrate();
    void useNotifyStore.persist.rehydrate();
    void useCompareStore.persist.rehydrate();
  }, []);
  return null;
}
