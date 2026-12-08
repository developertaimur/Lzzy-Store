import { create } from "zustand";
import { persist } from "zustand/middleware";
import { browserStorage } from "./storage";

const LIMIT = 12;

/** Product ids the visitor opened, most recent first. Local to this browser. */
type RecentlyViewedState = {
  ids: number[];
  add: (productId: number) => void;
  clear: () => void;
};

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      ids: [],
      add: (productId) => set({ ids: [productId, ...get().ids.filter((id) => id !== productId)].slice(0, LIMIT) }),
      clear: () => set({ ids: [] }),
    }),
    { name: "lzzy-recently-viewed", storage: browserStorage, version: 1, skipHydration: true },
  ),
);
