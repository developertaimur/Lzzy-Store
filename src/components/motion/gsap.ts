/**
 * GSAP setup, loaded lazily (dynamic import) so animation code never blocks the first paint.
 * WordPress: enqueue the same files from the theme (see WORDPRESS-NOTES.md §4).
 */
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
gsap.defaults({ ease: "power3.out", duration: 0.7 });

export { gsap, Flip, ScrollTrigger, SplitText };

export const MOTION_QUERIES = {
  desktop: "(min-width: 1024px)",
  finePointer: "(hover: hover) and (pointer: fine)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;

export const prefersReducedMotion = () => window.matchMedia(MOTION_QUERIES.reduce).matches;
