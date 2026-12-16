"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { RatingStars } from "@/components/ui/rating-stars";

export type CarouselReview = {
  id: number;
  reviewer: string;
  rating: number;
  review: string;
  date: string;
  verified: boolean;
  productName: string;
  productSlug: string;
};

const dateFormat = new Intl.DateTimeFormat("en-PK", { month: "short", year: "numeric", timeZone: "Asia/Karachi" });

/**
 * Customer reviews in a swipeable row. No autoplay: arrows scroll one card, and the native scroll keeps
 * touch, trackpad and keyboard (Tab into a card) working. Each slide is labelled "n of total".
 * WordPress: product reviews (comments) queried across products, e.g. the "Reviews by rating" block.
 */
export function ReviewsCarousel({
  reviews,
  average,
  total,
}: {
  reviews: CarouselReview[];
  average: number;
  total: number;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setEdges({ start: track.scrollLeft <= 4, end: track.scrollLeft >= max - 4 });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateEdges();
    track.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      track.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("li");
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };

  if (reviews.length === 0) return null;

  return (
    <section
      aria-labelledby="home-reviews"
      aria-roledescription="carousel"
      className="overflow-hidden bg-charcoal py-12 text-ivory lg:py-20"
      data-anim="reveal"
    >
      <div className="container-page flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-olive-on-dark">Reviews</p>
          <h2 id="home-reviews" className="mt-2 text-xl text-ivory lg:text-2xl">
            What customers say after a month, not a minute
          </h2>
          <p className="mt-2 flex items-center gap-2 text-sm text-ivory-muted">
            <RatingStars rating={average} />
            <span>
              {average.toFixed(1)} out of 5 from {total} reviews
            </span>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={edges.start}
            aria-label="Previous reviews"
            aria-controls="home-reviews-track"
            className="inline-flex size-tap items-center justify-center rounded-pill border border-charcoal-line text-ivory transition-colors hover:border-ivory/60 disabled:opacity-35 disabled:hover:border-charcoal-line"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={edges.end}
            aria-label="Next reviews"
            aria-controls="home-reviews-track"
            className="inline-flex size-tap items-center justify-center rounded-pill border border-charcoal-line text-ivory transition-colors hover:border-ivory/60 disabled:opacity-35 disabled:hover:border-charcoal-line"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        id="home-reviews-track"
        className="container-page mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto pb-2 scrollbar-none sm:scroll-px-6 lg:scroll-px-10 lg:gap-5"
      >
        {reviews.map((review, index) => (
          <li
            key={review.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${reviews.length}`}
            className="relative flex w-[86%] shrink-0 snap-start flex-col rounded-card border border-charcoal-line bg-charcoal-2 p-5 sm:w-[46%] lg:w-[31%] lg:p-6"
            data-anim-item
          >
            <p className="sr-only">Rated {review.rating} out of 5</p>
            <RatingStars rating={review.rating} />
            <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ivory/90">
              <p>“{review.review}”</p>
            </blockquote>
            <div className="mt-6 border-t border-charcoal-line pt-4 text-sm">
              <p className="flex items-center gap-1.5 font-medium text-ivory">
                {review.reviewer}
                {review.verified && (
                  <span className="inline-flex items-center gap-1 text-xs font-normal text-olive-on-dark">
                    <BadgeCheck aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Verified buyer
                  </span>
                )}
              </p>
              <p className="mt-1 text-ivory-muted">
                <Link
                  href={`/product/${review.productSlug}#reviews`}
                  className="inline-flex min-h-tap items-center underline decoration-ivory/25 underline-offset-4 transition-colors hover:text-ivory hover:decoration-ivory sm:min-h-0"
                >
                  {review.productName}
                </Link>
                <span aria-hidden="true"> · </span>
                <time dateTime={review.date}>{dateFormat.format(new Date(review.date))}</time>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
