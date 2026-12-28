"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { getProducts, SORT_OPTIONS, type CollectionData, type ProductPage, type ProductSort } from "@/lib/api";
import { cn } from "@/lib/cn";
import { formatPKR } from "@/lib/price";
import { ProductCard } from "@/components/product/product-card";
import { Sheet } from "@/components/ui/sheet";
import { FilterPanel } from "./filter-panel";
import { Pagination } from "./pagination";
import { useShopFlip } from "./use-shop-flip";
import {
  ATTRIBUTE_PARAMS,
  clearedFilters,
  countActiveFilters,
  parseShopParams,
  PER_PAGE,
  serializeShopParams,
  toProductQuery,
  type ShopFilters,
  type ShopScope,
} from "./shop-params";

type ShopViewProps = {
  initialFilters: ShopFilters;
  initialPage: ProductPage;
  facets: CollectionData;
  scope?: ShopScope;
  /** Show the search box in the toolbar (the main shop page). */
  showSearch?: boolean;
};

const NO_SCOPE: ShopScope = {};

const writeUrl = (filters: ShopFilters) =>
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${serializeShopParams(filters)}`);

/**
 * Filterable, paginated product grid. The server renders the page from the URL; afterwards every filter, sort or
 * page change updates the URL (history.replaceState, no reload) and refetches through src/lib/api.ts. Changing a
 * filter or the sort returns to page 1; the page number keeps every active filter.
 */
export function ShopView({ initialFilters, initialPage, facets, scope = NO_SCOPE, showSearch = false }: ShopViewProps) {
  // The API clamps a page past the end (e.g. ?page=9 with 3 pages) to the last page; follow what it returned.
  const [filters, setFilters] = useState({ ...initialFilters, page: initialPage.page });
  const [items, setItems] = useState<WooProduct[]>(initialPage.items);
  const [total, setTotal] = useState(initialPage.total);
  const [loading, setLoading] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [searchText, setSearchText] = useState(initialFilters.q);
  const filtersRef = useRef(filters);
  const requestRef = useRef(0);
  const pageChangedRef = useRef(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  const flip = useShopFlip(gridRef);
  const pathname = usePathname();

  const apply = useCallback(
    async (next: ShopFilters, updateUrl = true) => {
      filtersRef.current = next;
      setFilters(next);
      if (updateUrl) writeUrl(next);
      const request = ++requestRef.current;
      setLoading(true);
      const page = await getProducts(toProductQuery(next, scope));
      if (request !== requestRef.current) return;
      if (page.page !== next.page) {
        const clamped = { ...next, page: page.page };
        filtersRef.current = clamped;
        setFilters(clamped);
        writeUrl(clamped);
      }
      flip.capture();
      setItems(page.items);
      setTotal(page.total);
      setLoading(false);
    },
    [scope, flip],
  );

  // Fix the address bar if the server clamped the page number.
  useEffect(() => {
    if (initialFilters.page !== initialPage.page && serializeShopParams(parseShopParams(new URLSearchParams(window.location.search))) === serializeShopParams(initialFilters)) {
      writeUrl({ ...initialFilters, page: initialPage.page });
    }
  }, [initialFilters, initialPage.page]);

  const change = useCallback(
    (patch: Partial<ShopFilters>) => void apply({ ...filtersRef.current, ...patch, page: 1 }),
    [apply],
  );

  // The URL is the source of truth: if it differs from what the server rendered (e.g. restored from history), follow it.
  useEffect(() => {
    const fromUrl = parseShopParams(new URLSearchParams(window.location.search));
    if (serializeShopParams(fromUrl) !== serializeShopParams(initialFilters)) {
      setSearchText(fromUrl.q);
      void apply(fromUrl, false);
    }
  }, [initialFilters, apply]);

  // Debounced search box.
  useEffect(() => {
    if (searchText.trim() === filtersRef.current.q.trim()) return;
    const timer = window.setTimeout(() => change({ q: searchText }), 300);
    return () => window.clearTimeout(timer);
  }, [searchText, change]);

  // After a page change, move focus to the first product of the new page (keyboard and screen-reader users).
  useEffect(() => {
    flip.play();
    if (!pageChangedRef.current) return;
    pageChangedRef.current = false;
    gridRef.current?.querySelector<HTMLAnchorElement>("[data-card] h3 a")?.focus({ preventScroll: true });
  }, [items, flip]);

  /** Page change from the pagination: keep every filter, bring the top of the results into view. */
  const goToPage = (page: number) => {
    pageChangedRef.current = true;
    void apply({ ...filtersRef.current, page });
    const top = resultsRef.current;
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: "start" });
  };

  const clearAll = () => {
    setSearchText("");
    void apply({ ...clearedFilters(filters), q: "" });
  };

  const activeCount = countActiveFilters(filters);
  const chips = buildChips(filters, facets, scope);
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const firstShown = items.length ? (filters.page - 1) * PER_PAGE + 1 : 0;
  const lastShown = (filters.page - 1) * PER_PAGE + items.length;

  return (
    <div className="lg:grid lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-10 xl:gap-14">
      <aside aria-label="Filters" className="hidden lg:block">
        <div data-lenis-prevent className="sticky top-[calc(var(--lz-header-h)+1.5rem)] max-h-[calc(100dvh-var(--lz-header-h)-3rem)] overflow-y-auto overscroll-contain pb-6 pr-3 [scrollbar-width:thin]">
          <h2 className="sr-only">Filters</h2>
          <FilterPanel filters={filters} facets={facets} scope={scope} onChange={change} />
        </div>
      </aside>

      <div ref={resultsRef} className="min-w-0 scroll-mt-[calc(var(--lz-header-h)+1rem)]">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3">
          {showSearch && (
            <div className="relative w-full sm:w-auto sm:min-w-[260px] sm:flex-1 lg:max-w-sm">
              <label htmlFor="shop-search" className="sr-only">
                Search in shop
              </label>
              <Search
                aria-hidden="true"
                strokeWidth={1.75}
                className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted"
              />
              <input
                id="shop-search"
                type="search"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search products"
                autoComplete="off"
                enterKeyHint="search"
                className="h-tap w-full rounded-pill border border-line bg-surface pl-11 pr-4 text-sm text-ink placeholder:text-muted focus:border-olive"
              />
            </div>
          )}
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-haspopup="dialog"
            className="btn btn-outline flex-1 px-4 sm:flex-none lg:hidden"
          >
            <SlidersHorizontal aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            Filters
            {activeCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-pill bg-olive px-1.5 text-xs text-olive-ink tabular-nums">
                {activeCount}
              </span>
            )}
          </button>
          <div className="relative flex-1 sm:ml-auto sm:flex-none">
            <label htmlFor="shop-sort" className="sr-only">
              Sort by
            </label>
            <select
              id="shop-sort"
              value={filters.sort}
              onChange={(event) => change({ sort: event.target.value as ProductSort })}
              className="h-tap w-full cursor-pointer appearance-none rounded-pill border border-ink/20 bg-bg pl-4 pr-10 font-display text-sm font-bold text-ink hover:border-ink focus:border-olive"
            >
              {SORT_OPTIONS.filter(
                // "Biggest discount" means nothing while no product here is on sale.
                (option) => option.value !== "discount" || facets.onSale > 0 || filters.sort === "discount",
              ).map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="pointer-events-none absolute right-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
            >
              <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Result count + active filter chips */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p role="status" aria-live="polite" className="text-sm">
            {loading ? (
              "Updating results…"
            ) : (
              <>
                {total > PER_PAGE ? (
                  <>
                    Showing{" "}
                    <span className="font-semibold text-ink tabular-nums">
                      {firstShown}–{lastShown}
                    </span>{" "}
                    of
                  </>
                ) : (
                  "Showing"
                )}{" "}
                <span className="font-semibold text-ink tabular-nums">{total}</span> {total === 1 ? "product" : "products"}
                {filters.q.trim() && (
                  <>
                    {" "}
                    for <span className="font-semibold text-ink">“{filters.q.trim()}”</span>
                  </>
                )}
              </>
            )}
          </p>
          {chips.length > 0 && (
            <ul aria-label="Active filters" className="flex flex-wrap items-center gap-2">
              {chips.map((chip) => (
                <li key={chip.key}>
                  <button
                    type="button"
                    onClick={() => {
                      if (chip.key === "q") setSearchText("");
                      change(chip.remove(filtersRef.current));
                    }}
                    aria-label={`Remove filter: ${chip.label}`}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-pill border border-line bg-surface py-1.5 pl-3 pr-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-2"
                  >
                    {chip.label}
                    <X aria-hidden="true" className="h-3.5 w-3.5 text-ink" />
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex min-h-9 items-center px-1 text-xs font-semibold link-underline"
                >
                  Clear all
                </button>
              </li>
            </ul>
          )}
        </div>

        {/* Grid */}
        <h2 className="sr-only">Products</h2>
        {items.length > 0 ? (
          <ul
            ref={gridRef}
            aria-busy={loading}
            data-anim="flip-grid"
            className={cn(
              "mt-6 grid grid-cols-2 gap-x-3 gap-y-8 transition-opacity duration-200 sm:gap-x-5 md:grid-cols-3 2xl:grid-cols-4",
              loading && "opacity-60",
            )}
          >
            {items.map((product, index) => (
              <li key={product.id} data-flip-item={product.id}>
                <ProductCard product={product} priority={index < 2} />
              </li>
            ))}
          </ul>
        ) : (
          !loading && (
            <div className="mt-6 rounded-card border border-line bg-surface px-6 py-14 text-center">
              <p className="font-display text-lg font-bold">No products match these filters</p>
              <p className="mx-auto mt-2 max-w-sm text-sm">
                Try removing a filter or searching for something broader, like a product type.
              </p>
              <button type="button" onClick={clearAll} className="btn btn-primary mt-6">
                Clear all filters
              </button>
            </div>
          )
        )}

        {items.length > 0 && (
          <Pagination
            page={filters.page}
            totalPages={totalPages}
            hrefFor={(page) => `${pathname}${serializeShopParams({ ...filters, page })}`}
            onNavigate={goToPage}
            className="mt-12"
          />
        )}
      </div>

      <Sheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        side="bottom"
        title="Filters"
        className="lg:hidden"
        footer={
          <div className="flex gap-3">
            <button
              type="button"
              onClick={clearAll}
              disabled={activeCount === 0}
              className="btn btn-outline flex-1 px-4"
            >
              Clear all
            </button>
            <button type="button" onClick={() => setSheetOpen(false)} className="btn btn-primary flex-[2] px-4">
              {loading ? "Updating…" : `Show ${total} ${total === 1 ? "product" : "products"}`}
            </button>
          </div>
        }
      >
        <FilterPanel filters={filters} facets={facets} scope={scope} onChange={change} />
      </Sheet>
    </div>
  );
}

type Chip = { key: string; label: string; remove: (f: ShopFilters) => Partial<ShopFilters> };

function buildChips(filters: ShopFilters, facets: CollectionData, scope: ShopScope): Chip[] {
  const chips: Chip[] = [];
  const labelOf = (options: { value: string; label: string }[], value: string) =>
    options.find((o) => o.value === value)?.label ?? value;

  if (filters.q.trim()) chips.push({ key: "q", label: `“${filters.q.trim()}”`, remove: () => ({ q: "" }) });
  if (!scope.category) {
    for (const value of filters.categories) {
      chips.push({
        key: `c-${value}`,
        label: labelOf(facets.categories, value),
        remove: (f) => ({ categories: f.categories.filter((v) => v !== value) }),
      });
    }
  }
  if (filters.min !== null || filters.max !== null) {
    chips.push({
      key: "price",
      label: `${formatPKR(filters.min ?? facets.price.min)} – ${formatPKR(filters.max ?? facets.price.max)}`,
      remove: () => ({ min: null, max: null }),
    });
  }
  if (filters.inStock) chips.push({ key: "stock", label: "In stock", remove: () => ({ inStock: false }) });
  if (filters.onSale && !scope.onSale) chips.push({ key: "sale", label: "On sale", remove: () => ({ onSale: false }) });
  for (const { param } of ATTRIBUTE_PARAMS) {
    for (const value of filters.attributes[param]) {
      chips.push({
        key: `${param}-${value}`,
        label: value,
        remove: (f) => ({ attributes: { ...f.attributes, [param]: f.attributes[param].filter((v) => v !== value) } }),
      });
    }
  }
  return chips;
}
