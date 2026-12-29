"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { WooImage } from "@/types/woo";
import { cn } from "@/lib/cn";
import { useFocusTrap, useHydrated, useLockBodyScroll } from "@/lib/hooks";
import { ProductImage } from "./product-image";

type GalleryProps = {
  images: WooImage[];
  name: string;
  category?: string;
};

const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Product gallery: swipeable track (scroll-snap) with thumbnails, hover zoom on mouse devices and a
 * full-screen lightbox (arrow keys, swipe, Escape). WooCommerce: product image + gallery images.
 * The lightbox is portalled to <body>: the gallery column is sticky from 768px, and a sticky element is its own
 * stacking context, so inside it the lightbox sat under the header, the buy box and the WhatsApp button.
 */
export function ProductGallery({ images, name, category }: GalleryProps) {
  const hydrated = useHydrated();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ index: number; x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: reducedMotion() ? "auto" : "smooth" });
    setActive(index);
  }, []);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== active) setActive(index);
  };

  const onMove = (event: MouseEvent<HTMLButtonElement>, index: number) => {
    if (!finePointer()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setZoom({
      index,
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="md:sticky md:top-[calc(var(--lz-header-h)+1.5rem)] md:self-start">
      <div className="relative">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-card scrollbar-none"
          aria-label={`${name} images`}
          role="region"
        >
          {images.map((image, index) => (
            <div
              key={image.id}
              className="relative aspect-square w-full shrink-0 snap-center overflow-hidden bg-surface"
              data-fly-source={index === 0 ? "" : undefined}
            >
              <button
                type="button"
                onClick={() => setLightbox(index)}
                onMouseMove={(event) => onMove(event, index)}
                onMouseLeave={() => setZoom(null)}
                aria-label={`${name}, image ${index + 1} of ${images.length}: open full screen`}
                className="absolute inset-0 cursor-zoom-in overflow-hidden"
              >
                <span
                  className="absolute inset-0 transition-[scale] duration-300 ease-out"
                  style={
                    zoom?.index === index
                      ? { scale: "2", transformOrigin: `${zoom.x}% ${zoom.y}%` }
                      : { transformOrigin: "50% 50%" }
                  }
                >
                  <ProductImage
                    src={image.src}
                    alt={image.alt || name}
                    category={category}
                    label={name}
                    variant={index === 0 ? 0 : 1}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    priority={index === 0}
                  />
                </span>
              </button>
            </div>
          ))}
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-pill bg-bg/90 px-3 py-1.5 text-xs font-semibold text-ink tabular-nums"
        >
          <Expand className="h-3.5 w-3.5" strokeWidth={1.75} />
          {active + 1} / {images.length}
        </span>
      </div>

      {images.length > 1 && (
        <ul className="mt-3 flex gap-3" aria-label="Choose image">
          {images.map((image, index) => (
            <li key={image.id}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-current={active === index ? "true" : undefined}
                className={cn(
                  "relative block size-18 overflow-hidden rounded-[10px] border-2 transition-colors sm:size-20",
                  active === index ? "border-primary dark:border-accent" : "border-transparent hover:border-line",
                )}
              >
                <ProductImage
                  src={image.src}
                  alt=""
                  category={category}
                  variant={index === 0 ? 0 : 1}
                  sizes="80px"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      {hydrated &&
        createPortal(
          <Lightbox
            images={images}
            name={name}
            category={category}
            index={lightbox}
            onIndex={(index) => {
              setLightbox(index);
              goTo(index);
            }}
            onClose={() => setLightbox(null)}
          />,
          document.body,
        )}
    </div>
  );
}

function Lightbox({
  images,
  name,
  category,
  index,
  onIndex,
  onClose,
}: {
  images: WooImage[];
  name: string;
  category?: string;
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const open = index !== null;
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  const handleEscape = useCallback(() => onCloseRef.current(), []);

  useLockBodyScroll(open);
  useFocusTrap(panelRef, open, handleEscape, closeRef);

  const current = index ?? 0;
  const count = images.length;
  const prev = () => onIndex((current - 1 + count) % count);
  const next = () => onIndex((current + 1) % count);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") onIndex((current - 1 + count) % count);
      if (event.key === "ArrowRight") onIndex((current + 1) % count);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, current, count, onIndex]);

  const onTouchStart = (event: TouchEvent) => {
    touchX.current = event.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (event: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) (dx > 0 ? prev : next)();
  };

  const image = images[current];

  return (
    <div className={cn("fixed inset-0 z-70", !open && "pointer-events-none")} inert={!open}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${name}, image ${current + 1} of ${count}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={cn(
          "absolute inset-0 flex flex-col bg-charcoal text-white duration-300",
          open ? "visible opacity-100 transition-opacity" : "invisible opacity-0 transition-[opacity,visibility]",
        )}
      >
        <div className="flex shrink-0 items-center justify-between px-4 py-3">
          <p className="text-sm font-semibold text-white tabular-nums" aria-live="polite">
            {current + 1} / {count}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close full screen image"
            className="inline-flex size-tap items-center justify-center rounded-pill text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6">
          {image && (
            <div className="relative aspect-square w-[min(92vw,calc(100dvh-8rem))] overflow-hidden rounded-card">
              <ProductImage
                key={image.id}
                src={image.src}
                alt={image.alt || name}
                category={category}
                label={name}
                variant={current === 0 ? 0 : 1}
                sizes="92vw"
              />
            </div>
          )}
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-pill bg-charcoal-2 text-white hover:bg-charcoal-line sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="absolute right-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-pill bg-charcoal-2 text-white hover:bg-charcoal-line sm:right-6"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
