import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

/** Five stars filled to `rating` (0–5, halves rounded to the nearest 0.5). Purely visual; pass a text label alongside. */
export function RatingStars({ rating, className, size = "sm" }: { rating: number; className?: string; size?: "sm" | "md" }) {
  const rounded = Math.round(rating * 2) / 2;
  const iconClass = size === "sm" ? "h-3.5 w-3.5" : "h-4.5 w-4.5";
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => {
        const fill = rounded >= n ? 1 : rounded >= n - 0.5 ? 0.5 : 0;
        return (
          <span key={n} className={cn("relative inline-block", iconClass)}>
            <Star className={cn("absolute inset-0 text-line", iconClass)} strokeWidth={1.5} fill="currentColor" />
            {fill > 0 && (
              <span className="absolute inset-0 overflow-hidden" style={{ width: fill === 1 ? "100%" : "50%" }}>
                <Star className={cn("text-olive", iconClass)} strokeWidth={1.5} fill="currentColor" />
              </span>
            )}
          </span>
        );
      })}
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
