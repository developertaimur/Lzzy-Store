"use client";

import { useEffect, type RefObject } from "react";

/**
 * Reveal for client components that render after the page has loaded:
 * marks the element so the motion runtime animates it (slide up + fade, children with
 * `data-anim-item` stagger). Server components simply add `data-anim="reveal"` themselves.
 */
export function useReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.anim) return;
    el.dataset.anim = "reveal";
  }, [ref]);
}
