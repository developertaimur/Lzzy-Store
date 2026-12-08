import { createJSONStorage } from "zustand/middleware";

/**
 * localStorage for persisted stores, with a no-op fallback during server rendering
 * (Node 26 exposes an experimental `localStorage` global that must not be touched at build time).
 */
export const browserStorage = createJSONStorage(() =>
  typeof window === "undefined"
    ? { getItem: () => null, setItem: () => {}, removeItem: () => {} }
    : window.localStorage,
);
