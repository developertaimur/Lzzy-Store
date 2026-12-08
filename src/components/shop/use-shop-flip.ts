"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";

type GsapModule = typeof import("@/components/motion/gsap");
type FlipState = ReturnType<GsapModule["Flip"]["getState"]>;

/**
 * GSAP Flip for the shop grid: `capture()` records card positions before a filter or sort changes the list,
 * `play()` (after React renders) animates cards from their old spots to the new ones; new cards fade in.
 * GSAP loads in the background on mount; until then (and with reduced motion) the grid simply updates.
 * WordPress: the same idea with `data-anim="flip-grid"` around the AJAX-filtered product loop.
 */
export function useShopFlip(gridRef: RefObject<HTMLElement | null>) {
  const mod = useRef<GsapModule | null>(null);
  const state = useRef<FlipState | null>(null);

  useEffect(() => {
    let cancelled = false;
    void import("@/components/motion/gsap").then((m) => {
      if (!cancelled) mod.current = m;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return useMemo(
    () => ({
      capture: () => {
        const m = mod.current;
        const grid = gridRef.current;
        if (!m || !grid || m.prefersReducedMotion()) return;
        state.current = m.Flip.getState(grid.querySelectorAll("[data-flip-item]"));
      },
      play: () => {
        const m = mod.current;
        const grid = gridRef.current;
        const previous = state.current;
        state.current = null;
        if (!m || !grid || !previous) return;
        m.Flip.from(previous, {
          targets: grid.querySelectorAll("[data-flip-item]"),
          duration: 0.55,
          ease: "power2.inOut",
          stagger: 0.012,
          prune: true,
          onEnter: (elements) =>
            m.gsap.fromTo(elements, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.45, delay: 0.15 }),
        });
      },
    }),
    [gridRef],
  );
}
