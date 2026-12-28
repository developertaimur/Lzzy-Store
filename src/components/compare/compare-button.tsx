"use client";

import Link from "next/link";
import { ArrowLeftRight, Check, Plus } from "lucide-react";
import { COMPARE_MAX } from "@/config/compare";
import { isComparableCategory } from "@/lib/compare";
import { toggleCompare, type CompareProduct } from "@/lib/compare-actions";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/lib/hooks";
import { getStockState } from "@/lib/stock";
import { useCompareStore } from "@/store/compare-store";

/**
 * "Add to compare" (+) / "Added" (✓) toggle. Rendered only for eligible products: a comparable category and in
 * stock. When 4 are already selected the action becomes unavailable (aria-disabled; a click explains why).
 * `card`: light text button under a product card (sits above the card's stretched link). ProductCard hides it below
 * 640px, where that slot holds the wishlist toggle; phones add to compare from the product page.
 * `detail`: outlined full-width button in the product page buy box, with a link to the comparison.
 */
export function CompareButton({
  product,
  variant,
  className,
}: {
  product: CompareProduct;
  variant: "card" | "detail";
  className?: string;
}) {
  const hydrated = useHydrated();
  const selected = useCompareStore((s) => s.ids.includes(product.id));
  const count = useCompareStore((s) => s.ids.length);
  const isSelected = hydrated && selected;
  const full = hydrated && !selected && count >= COMPARE_MAX;

  if (!isComparableCategory(product.category) || getStockState(product) === "out") return null;

  const label = isSelected ? "Added" : full ? `Compare full (${COMPARE_MAX})` : "Add to compare";
  const Icon = isSelected ? Check : Plus;
  // The accessible name starts with the visible text (WCAG 2.5.3); hidden text adds the product and the reason.
  const fullNote = ". Remove a product from your comparison to add this one";
  const common = {
    type: "button" as const,
    onClick: () => toggleCompare(product),
    "aria-pressed": isSelected,
    "aria-disabled": full || undefined,
    "data-compare-toggle": "",
  };

  if (variant === "card") {
    return (
      <button
        {...common}
        className={cn(
          "relative z-10 -ml-1 inline-flex min-h-9 items-center gap-1.5 self-start rounded-pill px-1 text-xs font-medium transition-colors",
          isSelected ? "text-olive" : "text-muted hover:text-ink",
          full && "cursor-not-allowed opacity-50 hover:text-muted",
          className,
        )}
      >
        <Icon aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.25} />
        {label}
        <span className="sr-only">
          {isSelected ? ` to compare: ${product.name}` : `: ${product.name}${full ? fullNote : ""}`}
        </span>
      </button>
    );
  }

  return (
    <div className={className}>
      <button
        {...common}
        className={cn(
          "btn relative h-12 w-full border",
          isSelected ? "border-olive bg-olive/10 text-ink" : "btn-outline",
          full && "cursor-not-allowed opacity-50",
        )}
      >
        <Icon aria-hidden="true" className={cn("h-4.5 w-4.5", isSelected && "text-olive")} strokeWidth={2} />
        {isSelected ? "Added to compare" : label}
        {full && <span className="sr-only">{fullNote}</span>}
      </button>
      {hydrated && count > 0 && (
        <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3 text-sm text-muted">
          <span>
            {count} of {COMPARE_MAX} selected
          </span>
          <Link href={count >= 2 ? "/compare/view" : "/compare"} className="inline-flex min-h-tap items-center gap-1.5 font-medium text-ink link-underline">
            <ArrowLeftRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            {count >= 2 ? `Compare (${count})` : "Choose more to compare"}
          </Link>
        </p>
      )}
    </div>
  );
}
