import { create } from "zustand";
import { persist } from "zustand/middleware";
import { browserStorage } from "./storage";

export type NotifyRequest = { productId: number; contact: string; createdAt: string };

/**
 * "Notify me when back in stock". The dialog is rendered once in the layout; any button opens it
 * with a product. Requests are stored locally in the demo.
 * WooCommerce: a back-in-stock plugin (e.g. "Back In Stock Notifier"); see WORDPRESS-NOTES.md.
 */
type NotifyState = {
  target: { id: number; name: string } | null;
  requests: NotifyRequest[];
  open: (product: { id: number; name: string }) => void;
  close: () => void;
  save: (productId: number, contact: string) => void;
};

export const useNotifyStore = create<NotifyState>()(
  persist(
    (set, get) => ({
      target: null,
      requests: [],
      open: (product) => set({ target: product }),
      close: () => set({ target: null }),
      save: (productId, contact) =>
        set({
          requests: [
            ...get().requests.filter((r) => !(r.productId === productId && r.contact === contact)),
            { productId, contact, createdAt: new Date().toISOString() },
          ],
        }),
    }),
    {
      name: "lzzy-notify",
      storage: browserStorage,
      version: 1,
      skipHydration: true,
      partialize: (state) => ({ requests: state.requests }),
    },
  ),
);
