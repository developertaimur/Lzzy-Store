import { create } from "zustand";
import { persist } from "zustand/middleware";
import { browserStorage } from "./storage";

/**
 * Cart lines hold only the product id and quantity. Price and stock are always read fresh
 * from src/lib/api.ts, never trusted from storage.
 * WooCommerce equivalent: the session cart / Store API `GET /cart`.
 */
export type CartItem = { productId: number; quantity: number };

type CartState = {
  items: CartItem[];
  add: (productId: number, quantity?: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  remove: (productId: number) => void;
  /** Put a removed line back where it was ("Undo"). */
  restore: (item: CartItem, index: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (productId, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((item) => item.productId === productId);
          return {
            items: existing
              ? state.items.map((item) =>
                  item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item,
                )
              : [...state.items, { productId, quantity }],
          };
        }),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.productId !== productId)
              : state.items.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
        })),
      remove: (productId) => set((state) => ({ items: state.items.filter((item) => item.productId !== productId) })),
      restore: (item, index) =>
        set((state) => {
          if (state.items.some((i) => i.productId === item.productId)) return state;
          const items = [...state.items];
          items.splice(Math.min(index, items.length), 0, item);
          return { items };
        }),
      clear: () => set({ items: [] }),
    }),
    {
      name: "lzzy-cart",
      storage: browserStorage,
      version: 1,
      // Rehydrated after mount by <StoreHydration /> so server and first client render match.
      skipHydration: true,
    },
  ),
);

/** Total number of units in the cart. */
export const selectCartCount = (state: CartState) => state.items.reduce((sum, item) => sum + item.quantity, 0);
