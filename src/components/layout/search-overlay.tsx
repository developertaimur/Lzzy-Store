"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useFocusTrap, useLockBodyScroll } from "@/lib/hooks";
import { useUiStore } from "@/store/ui-store";

const SUGGESTIONS = ["Mechanical keyboard", "Wireless mouse", "Gaming headset", "Webcam", "Monitor arm", "Desk mat"];

/**
 * Full-width search panel. Submitting goes to /shop?q=… (WordPress: /?s=…&post_type=product).
 * Instant results (name, brand, category) are wired to src/lib/api.ts in Phase 2.
 */
export function SearchOverlay() {
  const isOpen = useUiStore((s) => s.panel === "search");
  const close = useUiStore((s) => s.close);
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [term, setTerm] = useState("");

  useLockBodyScroll(isOpen);
  useFocusTrap(panelRef, isOpen, close, inputRef);

  const go = (value: string) => {
    const q = value.trim();
    close();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    go(term);
  };

  return (
    <div className={cn("fixed inset-0 z-70", !isOpen && "pointer-events-none")} inert={!isOpen}>
      <div
        aria-hidden="true"
        onClick={close}
        className={cn(
          "absolute inset-0 bg-charcoal/50 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search products"
        className={cn(
          "absolute inset-x-0 top-0 border-b border-line bg-bg shadow-drawer duration-300 ease-out",
          // visibility transitions only when closing, so the input is focusable the moment it opens.
          isOpen
            ? "visible translate-y-0 opacity-100 transition-[translate,opacity]"
            : "invisible -translate-y-4 opacity-0 transition-[translate,opacity,visibility]",
        )}
      >
        <div className="container-page py-4 lg:py-8">
          <form role="search" onSubmit={onSubmit} className="flex items-center gap-2">
            <label htmlFor="site-search" className="sr-only">
              Search products, brands and categories
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="site-search"
                type="search"
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Search products or brands"
                autoComplete="off"
                enterKeyHint="search"
                className="h-12 w-full rounded-pill border border-line bg-surface pl-12 pr-4 text-base text-ink placeholder:text-muted focus:border-olive lg:h-14 lg:text-lg"
              />
            </div>
            <button type="button" className="icon-btn shrink-0" onClick={close} aria-label="Close search">
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </form>

          <div className="mt-5 pb-1">
            <p className="eyebrow">Popular searches</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((suggestion) => (
                <li key={suggestion}>
                  <button
                    type="button"
                    onClick={() => go(suggestion)}
                    className="inline-flex min-h-tap items-center gap-1.5 rounded-pill border border-line px-4 text-sm text-ink transition-colors hover:border-ink"
                  >
                    {suggestion}
                    <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
