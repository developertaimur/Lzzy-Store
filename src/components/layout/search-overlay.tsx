"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { getProducts } from "@/lib/api";
import { cn } from "@/lib/cn";
import { useFocusTrap, useLockBodyScroll } from "@/lib/hooks";
import { formatPKR, getPrice } from "@/lib/price";
import { useUiStore } from "@/store/ui-store";
import { ProductImage } from "@/components/product/product-image";

const SUGGESTIONS = ["Mechanical keyboard", "Wireless mouse", "Gaming headset", "Webcam", "Monitor arm", "Desk mat"];

type Results = { term: string; items: WooProduct[]; total: number };

/**
 * Full-width search panel with instant results (matches name, category, tags and the brand name in the title).
 * Submitting goes to /shop?q=… (WordPress: /?s=…&post_type=product, or Store API `search`).
 */
export function SearchOverlay() {
  const isOpen = useUiStore((s) => s.panel === "search");
  const close = useUiStore((s) => s.close);
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [term, setTerm] = useState("");
  const [results, setResults] = useState<Results | null>(null);

  useLockBodyScroll(isOpen);
  useFocusTrap(panelRef, isOpen, close, inputRef);

  const query = term.trim();

  useEffect(() => {
    if (query.length < 2) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      const page = await getProducts({ search: query, perPage: 6 });
      if (!cancelled) setResults({ term: query, items: page.items, total: page.total });
    }, 180);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query]);

  const shown = query.length >= 2 && results?.term === query ? results : null;

  const go = (value: string) => {
    const q = value.trim();
    close();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    go(term);
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" && shown?.items.length) {
      event.preventDefault();
      listRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    }
  };

  const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const links = [...(listRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])];
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (index === -1) return;
    event.preventDefault();
    if (event.key === "ArrowUp" && index === 0) inputRef.current?.focus();
    else links[Math.min(links.length - 1, Math.max(0, index + (event.key === "ArrowDown" ? 1 : -1)))]?.focus();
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
          "absolute inset-x-0 top-0 max-h-dvh overflow-y-auto overscroll-contain border-b border-line bg-bg shadow-drawer duration-300 ease-out",
          // visibility transitions only when closing, so the input is focusable the moment it opens.
          isOpen
            ? "visible translate-y-0 opacity-100 transition-[translate,opacity]"
            : "invisible -translate-y-4 opacity-0 transition-[translate,opacity,visibility]",
        )}
      >
        <div className="container-page py-4 lg:py-8">
          <form role="search" onSubmit={onSubmit} className="flex items-center gap-2">
            <label htmlFor="site-search" className="sr-only">
              Search products and categories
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
                onKeyDown={onInputKeyDown}
                placeholder="Search products"
                autoComplete="off"
                enterKeyHint="search"
                aria-describedby="search-status"
                className="h-12 w-full rounded-pill border border-line bg-surface pl-12 pr-4 text-base text-ink placeholder:text-muted focus:border-olive lg:h-14 lg:text-lg"
              />
            </div>
            <button type="button" className="icon-btn shrink-0" onClick={close} aria-label="Close search">
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </form>

          <p id="search-status" role="status" aria-live="polite" className="sr-only">
            {shown ? `${shown.total} ${shown.total === 1 ? "result" : "results"} for ${shown.term}` : ""}
          </p>

          {shown ? (
            <div className="mt-5 pb-1">
              {shown.items.length ? (
                <>
                  <p className="eyebrow">
                    {shown.total} {shown.total === 1 ? "product" : "products"}
                  </p>
                  <ul
                    ref={listRef}
                    onKeyDown={onListKeyDown}
                    className="mt-3 grid gap-1 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {shown.items.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={close}
                          className="flex min-h-tap items-center gap-3 rounded-card p-2 transition-colors hover:bg-surface"
                        >
                          <span className="relative aspect-square w-14 shrink-0 overflow-hidden rounded-md">
                            <ProductImage
                              src={product.images[0]?.src ?? ""}
                              alt=""
                              category={product.categories[0]?.slug}
                              sizes="56px"
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-ink">{product.name}</span>
                            <span className="block truncate text-xs text-muted">
                              {product.brands[0]?.name} · {product.categories[0]?.name}
                            </span>
                          </span>
                          <span className="price shrink-0 text-sm">{formatPKR(getPrice(product))}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => go(query)}
                    className="mt-4 inline-flex min-h-tap items-center gap-2 text-sm font-medium text-ink link-underline"
                  >
                    See all results for “{shown.term}”
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              ) : (
                <p className="text-sm text-muted">
                  No products match “{shown.term}”. Try a product name like Keychron K2 or a type like “headset”.
                </p>
              )}
            </div>
          ) : (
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
          )}
        </div>
      </div>
    </div>
  );
}
