"use client";

import { useEffect } from "react";
import { useCartStore } from "./cart-store";

/**
 * Loads persisted stores from localStorage after the first client render,
 * so server HTML and hydration match (no hydration warnings).
 */
export function StoreHydration() {
  useEffect(() => {
    void useCartStore.persist.rehydrate();
  }, []);
  return null;
}
