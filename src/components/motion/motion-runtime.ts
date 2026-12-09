/**
 * Site-wide motion, started once by <MotionController /> after hydration:
 *   • Lenis smooth scrolling synced to ScrollTrigger
 *   • [data-anim="reveal"]  sections slide up and fade in; [data-anim-item] children stagger
 *   • [data-count-to]       numbers count up when visible
 *   • [data-anim="story"]   story panels light up one by one; step counter follows (desktop)
 *   • [data-magnetic]       buttons lean towards the cursor (mouse only)
 *   • [data-site-header]    hides on scroll down, returns on scroll up
 *   • fly-to-cart           product image flies to [data-cart-icon]; [data-cart-count] bounces
 *   • page fade             <main> fades in on client navigation
 * Everything is skipped or reduced with prefers-reduced-motion, and lighter below 1024px.
 * The same data-* hooks are what the WordPress port uses (WORDPRESS-NOTES.md §4).
 */
import Lenis from "lenis";
import { registerScroller, isScrollLocked } from "@/lib/scroll-lock";
import { CART_ADD_EVENT, type CartAddDetail } from "@/lib/cart-actions";
import { gsap, MOTION_QUERIES, ScrollTrigger, prefersReducedMotion } from "./gsap";

const number = new Intl.NumberFormat("en-PK");
const INIT = "data-anim-ready";

let lenis: Lenis | null = null;
let pageContext: gsap.Context | null = null;
let observer: MutationObserver | null = null;
let revealObserver: IntersectionObserver | null = null;
let countObserver: IntersectionObserver | null = null;
/** Skip reveals for elements already on screen (page load and navigation, which fades the page instead). */
let skipVisible = true;
let pendingScan = 0;
/** Elements waiting for their first IntersectionObserver report; true = registered while skipVisible. */
const firstReport = new WeakMap<Element, boolean>();

const isDesktop = () => window.matchMedia(MOTION_QUERIES.desktop).matches;
const finePointer = () => window.matchMedia(MOTION_QUERIES.finePointer).matches;

/* ----------------------------------------------------------------------------------------------- */
/* Per-element initialisers (run for content present at load and content added later)              */
/* ----------------------------------------------------------------------------------------------- */

/*
 * One-shot reveals and count-ups use IntersectionObserver rather than ScrollTrigger: the browser reports
 * visibility without forcing a layout per element, which keeps start-up cheap on long pages.
 */

const revealTargets = (el: HTMLElement) => {
  const items = el.querySelectorAll<HTMLElement>("[data-anim-item]");
  return items.length ? Array.from(items) : [el];
};

function onReveal(entries: IntersectionObserverEntry[]) {
  pageContext?.add(() => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      const targets = revealTargets(el);
      const first = firstReport.get(el);
      if (first !== undefined) {
        firstReport.delete(el);
        // Already on screen at load (no flash, no delay to the largest paint) or scrolled past: leave it.
        if ((entry.isIntersecting && first) || entry.boundingClientRect.bottom < 0) {
          revealObserver?.unobserve(el);
          continue;
        }
        if (!entry.isIntersecting) {
          gsap.set(targets, { autoAlpha: 0, y: isDesktop() ? 28 : 16 });
          continue;
        }
      }
      if (!entry.isIntersecting) continue;
      revealObserver?.unobserve(el);
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y: isDesktop() ? 28 : 16 },
        { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "power2.out", clearProps: "transform,opacity,visibility" },
      );
    }
  });
}

function countUp(el: HTMLElement) {
  const to = Number(el.dataset.countTo);
  if (!Number.isFinite(to)) return;
  const state = { value: 0 };
  el.textContent = number.format(0);
  gsap.to(state, {
    value: to,
    duration: 1.4,
    ease: "power2.out",
    onUpdate: () => {
      el.textContent = number.format(Math.round(state.value));
    },
    onComplete: () => {
      el.textContent = number.format(to);
    },
  });
}

function onCount(entries: IntersectionObserverEntry[]) {
  pageContext?.add(() => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      const first = firstReport.get(el);
      if (first !== undefined) {
        firstReport.delete(el);
        if (entry.boundingClientRect.bottom < 0) {
          countObserver?.unobserve(el);
          continue;
        }
        // Not visible yet: show 0 until it is, so the count-up has somewhere to start.
        if (!entry.isIntersecting && Number.isFinite(Number(el.dataset.countTo))) el.textContent = number.format(0);
      }
      if (!entry.isIntersecting) continue;
      countObserver?.unobserve(el);
      countUp(el);
    }
  });
}

function observeReveal(el: HTMLElement) {
  revealObserver ??= new IntersectionObserver(onReveal, { rootMargin: "0px 0px -8% 0px" });
  firstReport.set(el, skipVisible);
  revealObserver.observe(el);
}

function observeCount(el: HTMLElement) {
  countObserver ??= new IntersectionObserver(onCount, { rootMargin: "0px 0px -6% 0px" });
  firstReport.set(el, skipVisible);
  countObserver.observe(el);
}

function initStory(section: HTMLElement) {
  const panels = Array.from(section.querySelectorAll<HTMLElement>("[data-story-panel]"));
  const step = section.querySelector<HTMLElement>("[data-story-step]");
  const visual = section.querySelector<HTMLElement>("[data-story-visual]");
  gsap.set(panels.slice(1), { opacity: 0.3 });
  panels.forEach((panel, index) => {
    ScrollTrigger.create({
      trigger: panel,
      start: "top 60%",
      end: "bottom 40%",
      onToggle: ({ isActive }) => {
        gsap.to(panel, { opacity: isActive ? 1 : 0.3, duration: 0.4, overwrite: "auto" });
        if (isActive) {
          if (step) step.textContent = String(index + 1).padStart(2, "0");
          if (visual) gsap.fromTo(visual, { scale: 0.97 }, { scale: 1, duration: 0.6, overwrite: "auto" });
        }
      },
    });
  });
}

function initMagnetic(el: HTMLElement) {
  if (!finePointer()) return;
  const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
  const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
  const move = (event: PointerEvent) => {
    const r = el.getBoundingClientRect();
    xTo(Math.max(-8, Math.min(8, (event.clientX - (r.left + r.width / 2)) * 0.2)));
    yTo(Math.max(-6, Math.min(6, (event.clientY - (r.top + r.height / 2)) * 0.3)));
  };
  const leave = () => {
    xTo(0);
    yTo(0);
  };
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerleave", leave);
  return () => {
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerleave", leave);
    gsap.set(el, { clearProps: "transform" });
  };
}

/** Finds hooks inside `root` that have not been initialised yet. */
function scan(root: ParentNode) {
  if (!pageContext) return;
  const reduce = prefersReducedMotion();
  const pick = (selector: string) =>
    Array.from(root.querySelectorAll<HTMLElement>(selector)).filter((el) => !el.hasAttribute(INIT));
  const cleanups: (() => void)[] = [];
  let addedStory = 0;

  pageContext.add(() => {
    for (const el of pick('[data-anim="reveal"]')) {
      el.setAttribute(INIT, "");
      if (!reduce) observeReveal(el);
    }
    for (const el of pick("[data-count-to]")) {
      el.setAttribute(INIT, "");
      if (!reduce) observeCount(el);
    }
    for (const el of pick('[data-anim="story"]')) {
      el.setAttribute(INIT, "");
      if (!reduce && isDesktop()) {
        initStory(el);
        addedStory += 1;
      }
    }
    for (const el of pick("[data-magnetic]")) {
      el.setAttribute(INIT, "");
      if (!reduce) {
        const off = initMagnetic(el);
        if (off) cleanups.push(off);
      }
    }
    return () => cleanups.forEach((fn) => fn());
  });
  // Only scrubbed effects use ScrollTrigger; measure once after adding them.
  if (addedStory) ScrollTrigger.refresh();
}

/** Batches DOM changes into one scan per frame. */
function scheduleScan() {
  if (pendingScan) return;
  pendingScan = requestAnimationFrame(() => {
    pendingScan = 0;
    scan(document);
  });
}

/* ----------------------------------------------------------------------------------------------- */
/* Global behaviours                                                                                */
/* ----------------------------------------------------------------------------------------------- */

function startLenis() {
  if (prefersReducedMotion()) return;
  lenis = new Lenis({
    duration: 1.05,
    anchors: { offset: -96 },
    // Drawers, menus, the filter sidebar and other inner scroll areas scroll natively.
    prevent: (node) => Boolean(node.closest?.("[role=dialog], [data-lenis-prevent], [role=listbox]")),
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  registerScroller(lenis);
}

function headerAutoHide() {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  if (!header) return () => {};
  let last = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    const delta = y - last;
    last = y;
    if (isScrollLocked() || header.contains(document.activeElement)) return;
    if (y < 160 || delta < -6) header.dataset.hidden = "false";
    else if (delta > 6) header.dataset.hidden = "true";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

function bounceCounter() {
  // The count badge may only appear after React renders the new count.
  requestAnimationFrame(() => {
    const target =
      document.querySelector<HTMLElement>("[data-cart-count]") ?? document.querySelector<HTMLElement>("[data-cart-icon]");
    if (!target) return;
    gsap.fromTo(target, { scale: 1 }, { scale: 1.45, duration: 0.16, yoyo: true, repeat: 1, ease: "power2.out", clearProps: "scale" });
  });
}

function flyToCart(event: Event) {
  const { source } = (event as CustomEvent<CartAddDetail>).detail;
  const icon = document.querySelector<HTMLElement>("[data-cart-icon]");
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  if (header) header.dataset.hidden = "false";
  if (!icon || prefersReducedMotion()) {
    bounceCounter();
    return;
  }
  const origin =
    source?.closest("[data-card]")?.querySelector<HTMLElement>(".aspect-square") ??
    document.querySelector<HTMLElement>("[data-fly-source]") ??
    source ??
    null;
  if (!origin) {
    bounceCounter();
    return;
  }
  const from = origin.getBoundingClientRect();
  const to = icon.getBoundingClientRect();
  const size = isDesktop() ? 72 : 52;
  const img = origin.querySelector("img");

  const ghost = document.createElement("div");
  ghost.setAttribute("aria-hidden", "true");
  Object.assign(ghost.style, {
    position: "fixed",
    left: `${from.left + from.width / 2 - size / 2}px`,
    top: `${from.top + from.height / 2 - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: "999px",
    zIndex: "90",
    pointerEvents: "none",
    background: img ? `center / cover no-repeat url("${img.currentSrc || img.src}")` : "var(--lz-olive)",
    boxShadow: "0 10px 30px -10px rgb(0 0 0 / 0.45)",
    border: "2px solid var(--lz-bg)",
  });
  document.body.appendChild(ghost);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  gsap
    .timeline({
      onComplete: () => {
        ghost.remove();
        bounceCounter();
      },
    })
    .fromTo(ghost, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.22, ease: "back.out(2)" })
    .to(ghost, { x: dx, duration: 0.75, ease: "power2.inOut" }, ">-0.02")
    .to(ghost, { y: dy, duration: 0.75, ease: "back.in(1.6)" }, "<")
    .to(ghost, { scale: 0.25, opacity: 0.4, duration: 0.75, ease: "power1.in" }, "<");
}

/* ----------------------------------------------------------------------------------------------- */
/* Public API                                                                                       */
/* ----------------------------------------------------------------------------------------------- */

export function initMotion(): () => void {
  startLenis();
  const stopHeader = headerAutoHide();
  window.addEventListener(CART_ADD_EVENT, flyToCart);

  pageContext = gsap.context(() => {});
  scan(document);
  skipVisible = false;

  // Content rendered later (client fetches, "Load more", recently viewed, useReveal) gets the same treatment.
  const main = document.getElementById("main");
  if (main) {
    observer = new MutationObserver((records) => {
      if (records.some((r) => r.addedNodes.length || r.type === "attributes")) scheduleScan();
    });
    observer.observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-anim"] });
  }

  return () => {
    observer?.disconnect();
    disconnectViewObservers();
    cancelAnimationFrame(pendingScan);
    pageContext?.revert();
    stopHeader();
    window.removeEventListener(CART_ADD_EVENT, flyToCart);
    registerScroller(null);
    lenis?.destroy();
    lenis = null;
  };
}

function disconnectViewObservers() {
  revealObserver?.disconnect();
  countObserver?.disconnect();
  revealObserver = null;
  countObserver = null;
}

/** Called before paint after a client-side navigation. */
export function onRouteChange() {
  disconnectViewObservers();
  pageContext?.revert();
  pageContext = gsap.context(() => {});
  document.querySelectorAll(`[${INIT}]`).forEach((el) => el.removeAttribute(INIT));
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  if (header) header.dataset.hidden = "false";
  lenis?.resize();
  const main = document.getElementById("main");
  if (main && !prefersReducedMotion()) {
    gsap.fromTo(main, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out", clearProps: "all" });
  }
  // Wait for the new page's layout before measuring trigger positions.
  skipVisible = true;
  requestAnimationFrame(() => {
    scan(document);
    skipVisible = false;
  });
}
