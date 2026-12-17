import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { COMPARE_MAX } from "@/config/compare";
import { browserStorage } from "./storage";

export type CompareAddResult = "added" | "duplicate" | "full" | "other-category";

/**
 * Products picked for comparison: up to 4 ids, all from one category (the slug is stored to enforce it).
 * Local to this browser, like the wishlist. Added manually only; nothing is added automatically.
 * WooCommerce: a compare plugin keeps the same list in a cookie or the session (see WORDPRESS-NOTES.md).
 */
type CompareState = {
  category: string | null;
  ids: number[];
  add: (productId: number, category: string) => CompareAddResult;
  remove: (productId: number) => void;
  clear: () => void;
};

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      category: null,
      ids: [],
      add: (productId, category) => {
        const { ids, category: current } = get();
        if (ids.includes(productId)) return "duplicate";
        if (ids.length > 0 && current !== category) return "other-category";
        if (ids.length >= COMPARE_MAX) return "full";
        set({ ids: [...ids, productId], category });
        return "added";
      },
      remove: (productId) => {
        const ids = get().ids.filter((id) => id !== productId);
        set({ ids, category: ids.length ? get().category : null });
      },
      clear: () => set({ ids: [], category: null }),
    }),
    { name: "lzzy-compare", storage: browserStorage, version: 1, skipHydration: true },
  ),
);

/** True once the saved selection has been read from localStorage (avoids flashing an empty comparison). */
export function useCompareReady(): boolean {
  return useSyncExternalStore(
    (onChange) => useCompareStore.persist.onFinishHydration(onChange),
    () => useCompareStore.persist.hasHydrated(),
    () => false,
  );
}
