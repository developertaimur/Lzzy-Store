"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

type Runtime = typeof import("./motion-runtime");

/**
 * Loads the motion runtime after hydration (keeps GSAP and Lenis off the critical path)
 * and tells it about client-side navigations.
 */
export function MotionController() {
  const pathname = usePathname();
  const runtime = useRef<Runtime | null>(null);
  const firstPath = useRef(pathname);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const start = () => {
      void import("./motion-runtime").then((mod) => {
        if (cancelled) return;
        runtime.current = mod;
        cleanup = mod.initMotion();
      });
    };
    // Start when the browser is idle so it never competes with the first paint.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 3000 })
      : window.setTimeout(start, 300);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cleanup?.();
    };
  }, []);

  useLayoutEffect(() => {
    if (pathname === firstPath.current) return;
    firstPath.current = pathname;
    runtime.current?.onRouteChange();
  }, [pathname]);

  return null;
}
