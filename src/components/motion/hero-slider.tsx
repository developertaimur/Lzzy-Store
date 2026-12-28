"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import { HERO_INTERVAL_MS } from "@/config/home";
import { cn } from "@/lib/cn";
import { ProductImage } from "@/components/product/product-image";

export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  secondary: { label: string; href: string };
  product: {
    name: string;
    slug: string;
    price: string;
    rating: string;
    image: { src: string; alt: string };
    category?: string;
  };
};

type GsapModule = typeof import("./gsap");

/**
 * Home hero: 3 slides on charcoal. Headlines reveal word by word (SplitText) on slide change, the visual has
 * depth layers that follow the mouse and drift on scroll (parallax). Autoplay pauses on hover, keyboard focus
 * and with the pause button; reduced motion turns autoplay and movement off.
 * WordPress: `data-anim="parallax"` + `data-depth` hooks in front-page.php (see WORDPRESS-NOTES.md §4).
 */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gsapRef = useRef<GsapModule | null>(null);
  const firstRender = useRef(true);
  const count = slides.length;

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  // Reduced motion: no autoplay.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  // Autoplay.
  const running = playing && !hovered && !focused;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => go(index + 1), HERO_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [running, index, go]);

  // Load GSAP in the background, then set up mouse + scroll parallax (desktop, motion allowed).
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const root = rootRef.current;
    void import("./gsap").then((m) => {
      if (cancelled || !root) return;
      gsapRef.current = m;
      const mm = m.gsap.matchMedia();
      mm.add(`${m.MOTION_QUERIES.desktop} and (prefers-reduced-motion: no-preference)`, () => {
        const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-depth]"));
        const movers = layers.map((el) => ({
          depth: Number(el.dataset.depth) || 0,
          x: m.gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" }),
          y: m.gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" }),
        }));
        const onMove = (event: PointerEvent) => {
          const r = root.getBoundingClientRect();
          const dx = (event.clientX - r.left) / r.width - 0.5;
          const dy = (event.clientY - r.top) / r.height - 0.5;
          for (const mover of movers) {
            mover.x(dx * mover.depth * 70);
            mover.y(dy * mover.depth * 50);
          }
        };
        root.addEventListener("pointermove", onMove);
        // Scroll parallax: layers drift at different speeds as the hero leaves the screen.
        m.gsap.to("[data-hero-visual]", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
        });
        m.gsap.to("[data-hero-copy]", {
          y: 60,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
        });
        return () => root.removeEventListener("pointermove", onMove);
      });
      cleanup = () => mm.revert();
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  // Slide-change animation (not on first load, so the first headline paints immediately).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const m = gsapRef.current;
    const slide = slideRefs.current[index];
    if (!m || !slide || m.prefersReducedMotion()) return;
    const title = slide.querySelector<HTMLElement>("[data-hero-title]");
    const ctx = m.gsap.context(() => {
      if (title) {
        const split = m.SplitText.create(title, { type: "words", mask: "words" });
        m.gsap.from(split.words, {
          yPercent: 110,
          duration: 0.8,
          stagger: 0.06,
          ease: "power4.out",
          onComplete: () => split.revert(),
        });
      }
      m.gsap.from(slide.querySelectorAll("[data-hero-fade]"), { y: 18, opacity: 0, duration: 0.7, stagger: 0.08, delay: 0.15 });
      m.gsap.from(slide.querySelector("[data-hero-product]"), { scale: 0.92, opacity: 0, duration: 0.9, ease: "power3.out" });
    }, slide);
    return () => ctx.revert();
  }, [index]);

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative overflow-hidden bg-charcoal text-white"
      data-anim="parallax"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <h1 className="sr-only">Lzzy Tech: keyboards, mice, headsets and desk accessories in Pakistan</h1>
      <div className="container-page">
        <div className="grid" aria-live={running ? "off" : "polite"}>
          {slides.map((slide, i) => {
            const active = i === index;
            return (
              <div
                key={slide.id}
                ref={(el) => {
                  slideRefs.current[i] = el;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                inert={!active}
                className={cn(
                  "grid items-center gap-8 pb-24 pt-10 [grid-area:1/1] sm:pt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:pb-28 lg:pt-16",
                  "transition-[opacity,visibility] duration-700 ease-out",
                  active ? "visible opacity-100" : "invisible opacity-0",
                )}
              >
                <div data-hero-copy>
                  <p className="eyebrow text-olive-on-dark" data-hero-fade>
                    {slide.eyebrow}
                  </p>
                  <h2
                    data-hero-title
                    className="mt-4 max-w-[14ch] text-[2.5rem] leading-[1.05] tracking-tightest text-white sm:text-3xl lg:text-4xl"
                  >
                    {slide.title}
                  </h2>
                  <p className="mt-5 max-w-md text-base text-white lg:text-lg" data-hero-fade>
                    {slide.body}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3" data-hero-fade>
                    <Link href={slide.cta.href} className="btn btn-on-dark h-12 px-7" data-magnetic>
                      {slide.cta.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    <Link
                      href={slide.secondary.href}
                      className="btn h-12 border border-white/40 px-6 text-white hover:border-white"
                    >
                      {slide.secondary.label}
                    </Link>
                  </div>
                </div>

                <div data-hero-visual className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[540px]">
                  <span aria-hidden="true" data-depth="0.08" className="absolute inset-[2%] rounded-full border border-charcoal-line" />
                  <span aria-hidden="true" data-depth="0.18" className="absolute inset-[10%] rounded-full bg-charcoal-2" />
                  <Link
                    href={`/product/${slide.product.slug}`}
                    data-depth="0.32"
                    data-hero-product
                    tabIndex={-1}
                    aria-hidden="true"
                    className="absolute inset-[18%] overflow-hidden rounded-card shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]"
                  >
                    <ProductImage
                      src={slide.product.image.src}
                      alt=""
                      category={slide.product.category}
                      label={slide.product.name}
                      sizes="(min-width: 1024px) 340px, 60vw"
                      priority={i === 0}
                    />
                  </Link>
                  <span
                    data-depth="0.55"
                    data-hero-fade
                    className="absolute bottom-[10%] left-0 rounded-card bg-white px-3.5 py-2.5 text-charcoal shadow-soft sm:left-[2%]"
                  >
                    <span className="block text-[11px] font-semibold uppercase tracking-eyebrow text-charcoal">{slide.product.name.split(" ").slice(0, 3).join(" ")}</span>
                    <span className="price block text-base">{slide.product.price}</span>
                  </span>
                  <span
                    data-depth="0.75"
                    data-hero-fade
                    className="absolute right-0 top-[12%] inline-flex items-center gap-1.5 rounded-pill bg-olive-on-dark px-3 py-1.5 text-sm font-bold text-charcoal shadow-soft sm:right-[4%]"
                  >
                    <Star aria-hidden="true" className="h-3.5 w-3.5 fill-current" />
                    {slide.product.rating}
                    <span className="sr-only">average rating</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="absolute inset-x-0 bottom-6 lg:bottom-8">
          <div className="container-page flex items-center gap-3">
            <ol className="flex flex-1 items-center gap-2" aria-label="Choose slide">
              {slides.map((slide, i) => (
                <li key={slide.id} className="flex-1 sm:max-w-28">
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show slide ${i + 1}: ${slide.title}`}
                    aria-current={i === index ? "true" : undefined}
                    className="group flex h-tap w-full items-center"
                  >
                    <span className="relative h-0.5 w-full overflow-hidden rounded-pill bg-charcoal-line group-hover:bg-white/60">
                      {i === index && (
                        <span
                          key={`${index}-${running}`}
                          className={cn("absolute inset-y-0 left-0 bg-white", running ? "lz-hero-progress" : "w-full")}
                          style={running ? { animationDuration: `${HERO_INTERVAL_MS}ms` } : undefined}
                        />
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="inline-flex size-tap items-center justify-center rounded-pill text-white hover:bg-white/10"
              >
                {playing ? <Pause aria-hidden="true" className="h-4 w-4" /> : <Play aria-hidden="true" className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous slide"
                className="inline-flex size-tap items-center justify-center rounded-pill text-white hover:bg-white/10"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next slide"
                className="inline-flex size-tap items-center justify-center rounded-pill text-white hover:bg-white/10"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
