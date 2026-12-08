"use client";

import { forwardRef } from "react";
import { TriangleAlert } from "lucide-react";
import type { StockIssue } from "@/lib/use-stock-check";
import { cn } from "@/lib/cn";

/**
 * Shown when a re-check finds less stock than the cart holds. Lists each change and offers a one-click fix.
 * WooCommerce shows the same situation as a notice ("Sorry, we do not have enough … in stock").
 */
export const StockAlert = forwardRef<HTMLDivElement, { issues: StockIssue[]; onAccept: () => void; className?: string; blocking?: boolean }>(
  function StockAlert({ issues, onAccept, className, blocking = false }, ref) {
    if (issues.length === 0) return null;
    return (
      <div
        ref={ref}
        tabIndex={-1}
        role="alert"
        className={cn("rounded-card border border-sale/40 bg-sale/5 p-4 text-sm outline-none", className)}
      >
        <p className="flex items-center gap-2 font-display font-bold text-ink">
          <TriangleAlert aria-hidden="true" className="h-4.5 w-4.5 text-sale" strokeWidth={1.75} />
          Stock changed while you were shopping
        </p>
        <ul className="mt-2 space-y-1.5 text-ink">
          {issues.map((issue) => (
            <li key={issue.productId} className="flex flex-wrap gap-x-2">
              <span className="font-medium">{issue.name}:</span>
              {issue.available === 0 ? (
                <span>
                  now <span className="font-medium text-sale">sold out</span>, will be removed
                </span>
              ) : (
                <span>
                  you had <s className="tabular-nums">{issue.requested}</s>, only{" "}
                  <span className="font-medium tabular-nums text-sale">{issue.available}</span> left
                </span>
              )}
            </li>
          ))}
        </ul>
        {blocking && <p className="mt-2 text-muted">Please accept the changes before placing your order.</p>}
        <button type="button" onClick={onAccept} className="btn btn-primary mt-3 w-full sm:w-auto">
          Update my cart
        </button>
      </div>
    );
  },
);
