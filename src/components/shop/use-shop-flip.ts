"use client";

import { useMemo, type RefObject } from "react";

/**
 * Hook point for animating the grid when filters reorder it: `capture()` before the items change,
 * `play()` after they render. Phase 6 replaces the body with GSAP Flip.
 */
export function useShopFlip(gridRef: RefObject<HTMLElement | null>) {
  return useMemo(
    () => ({
      capture: () => void gridRef,
      play: () => {},
    }),
    [gridRef],
  );
}
