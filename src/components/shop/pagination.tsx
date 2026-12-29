"use client";

import type { MouseEvent, ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** 1 … 4 5 6 … 20: first, last, the current page and one page either side. */
export function pageList(page: number, totalPages: number): (number | "gap")[] {
  const pages = new Set([1, totalPages, page - 1, page, page + 1].filter((p) => p >= 1 && p <= totalPages));
  const sorted = [...pages].sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    const prev = sorted[i - 1];
    if (prev !== undefined && p - prev === 2) out.push(prev + 1);
    else if (prev !== undefined && p - prev > 2) out.push("gap");
    out.push(p);
  });
  return out;
}

/**
 * Numbered pagination with Previous / Next. Every control is a real link (`?page=2` plus the active filters), so
 * it works without JavaScript, can be opened in a new tab and is crawlable; a plain click is handled in place.
 * WooCommerce: `woocommerce_pagination()` / the Query Pagination block.
 */
export function Pagination({
  page,
  totalPages,
  hrefFor,
  onNavigate,
  className,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
  onNavigate: (page: number) => void;
  className?: string;
}) {
  if (totalPages <= 1) return null;

  const go = (target: number) => (event: MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle new-tab / new-window clicks.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(target);
  };

  const step = (target: number, label: string, icon: ReactNode, iconFirst: boolean) => {
    const disabled = target < 1 || target > totalPages;
    const content = (
      <>
        {iconFirst && icon}
        <span className="max-sm:sr-only">{label}</span>
        {!iconFirst && icon}
      </>
    );
    const base =
      "inline-flex h-tap min-w-tap items-center justify-center gap-1.5 rounded-pill border px-3 font-display text-sm font-bold sm:px-4";
    if (disabled) {
      return (
        <span aria-disabled="true" className={cn(base, "border-line text-muted opacity-50")}>
          {content}
        </span>
      );
    }
    return (
      <a href={hrefFor(target)} onClick={go(target)} rel={label === "Next" ? "next" : "prev"} className={cn(base, "border-ink/20 text-ink transition-colors hover:border-ink")}>
        {content}
      </a>
    );
  };

  return (
    <nav aria-label="Pagination" className={cn("flex flex-col items-center gap-3", className)}>
      <ul className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
        <li>{step(page - 1, "Previous", <ChevronLeft aria-hidden="true" className="h-4 w-4" strokeWidth={2} />, true)}</li>
        {pageList(page, totalPages).map((item, index) =>
          item === "gap" ? (
            <li key={`gap-${index}`} aria-hidden="true" className="inline-flex w-6 justify-center text-muted">
              …
            </li>
          ) : (
            <li key={item}>
              <a
                href={hrefFor(item)}
                onClick={go(item)}
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
                className={cn(
                  "inline-flex size-tap items-center justify-center rounded-pill text-sm font-bold tabular-nums transition-colors",
                  item === page ? "bg-primary text-primary-ink" : "text-ink hover:bg-surface-2",
                )}
              >
                {item}
              </a>
            </li>
          ),
        )}
        <li>{step(page + 1, "Next", <ChevronRight aria-hidden="true" className="h-4 w-4" strokeWidth={2} />, false)}</li>
      </ul>
      <p className="text-sm text-muted">
        Page <span className="tabular-nums">{page}</span> of <span className="tabular-nums">{totalPages}</span>
      </p>
    </nav>
  );
}
