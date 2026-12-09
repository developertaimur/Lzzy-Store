import { cn } from "@/lib/cn";

/**
 * Five stars filled to `rating` (0–5, rounded to the nearest half). Purely visual; pass a text label alongside.
 * One masked element (`.lz-stars` in globals.css) instead of ten SVG icons, which keeps grids light.
 */
export function RatingStars({ rating, className, size = "sm" }: { rating: number; className?: string; size?: "sm" | "md" }) {
  const rounded = Math.max(0, Math.min(5, Math.round(rating * 2) / 2));
  // Stars are 24 units wide with a 2-unit gap (130 units for five), so a half star ends at its centre.
  const width = ((Math.floor(rounded) * 26 + (rounded % 1 ? 12 : 0)) / 130) * 100;
  return (
    <span className={cn("lz-stars", size === "md" && "lz-stars-md", className)} aria-hidden="true">
      <span style={{ width: `${width}%` }} />
    </span>
  );
}

/** Stars plus "4.6 (12)" with an accessible label. */
export function RatingSummary({
  average,
  count,
  className,
  size = "sm",
}: {
  average: number;
  count: number;
  className?: string;
  size?: "sm" | "md";
}) {
  if (count === 0) {
    return <span className={cn("text-xs text-muted", className)}>No reviews yet</span>;
  }
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <RatingStars rating={average} size={size} />
      <span className="sr-only">
        Rated {average.toFixed(1)} out of 5 from {count} {count === 1 ? "review" : "reviews"}
      </span>
      <span aria-hidden="true" className={cn("tabular-nums text-muted", size === "sm" ? "text-xs" : "text-sm")}>
        {average.toFixed(1)} ({count})
      </span>
    </span>
  );
}
