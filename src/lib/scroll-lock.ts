/**
 * Bridge between modal panels and the smooth-scroll engine (Lenis), without importing Lenis here.
 * Panels call lock/unlock (nested locks are counted); the motion runtime registers Lenis on load.
 */
type Pausable = { stop: () => void; start: () => void };

let scroller: Pausable | null = null;
let locks = 0;

export function registerScroller(next: Pausable | null) {
  scroller = next;
  if (scroller && locks > 0) scroller.stop();
}

export function lockScroll() {
  locks += 1;
  if (locks === 1) scroller?.stop();
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) scroller?.start();
}

export const isScrollLocked = () => locks > 0;
