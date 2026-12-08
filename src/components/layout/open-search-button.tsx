"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { useUiStore } from "@/store/ui-store";

/** Opens the global search overlay (used on the 404 page and empty states). */
export function OpenSearchButton({ className, label = "Search products" }: { className?: string; label?: string }) {
  const open = useUiStore((s) => s.open);
  return (
    <button type="button" onClick={() => open("search")} aria-haspopup="dialog" className={cn("btn btn-primary", className)}>
      <Search aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.75} />
      {label}
    </button>
  );
}
