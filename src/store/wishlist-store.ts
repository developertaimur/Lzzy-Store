import { create } from "zustand";
import { persist } from "zustand/middleware";
import { browserStorage } from "./storage";

/**
 * Saved product ids, newest first. Local to this browser.
 * WooCommerce: no core wishlist; a plugin such as YITH WooCommerce Wishlist (see WORDPRESS-NOTES.md).
 */
type WishlistState = {
  ids: number[];
  toggle: (productId: number) => boolean;
  remove: (productId: number) => void;
  clear: () => void;
};

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      /** Returns true when the product is now saved. */
      toggle: (productId) => {
        const saved = get().ids.includes(productId);
        set({ ids: saved ? get().ids.filter((id) => id !== productId) : [productId, ...get().ids] });
        return !saved;
      },
      remove: (productId) => set({ ids: get().ids.filter((id) => id !== productId) }),
      clear: () => set({ ids: [] }),
    }),
    { name: "lzzy-wishlist", storage: browserStorage, version: 1, skipHydration: true },
  ),
);
