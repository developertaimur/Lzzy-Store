"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowLeftRight, Crown, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { COMPARE_MAX, NOT_SPECIFIED } from "@/config/compare";
import { addToCart } from "@/lib/cart-actions";
import { cn } from "@/lib/cn";
import { compareCategory, lowestPriceIds, specTable, type SpecTableRow } from "@/lib/compare";
import { discountPercent, formatPKR, getPrice, getRegularPrice, isOnSale } from "@/lib/price";
import { getStockState, stockLabel } from "@/lib/stock";
import { useCompareReady, useCompareStore } from "@/store/compare-store";
import { toast } from "@/store/toast-store";
import { ProductImage } from "@/components/product/product-image";
import { WishlistButton } from "@/components/product/product-card-actions";
import { specIcon } from "./spec-icons";
import { useCompareProducts } from "./use-compare-products";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Compare page, step 2: the selected products and the category's specifications. One layout that changes at
 * 1024px (client's "Product Comparison UI: Mobile & Desktop" document):
 * - Below 1024px: the products in a swipeable carousel (about two cards and the edge of the next) with position dots,
 *   specification tabs that scroll sideways, and the selected specification as a vertical list of cards, one per
 *   product. Only the carousel and the tab row scroll sideways; the page itself never does.
 * - From 1024px: the product cards side by side in four columns, the tabs in one row, and the selected specification
 *   in four columns aligned under the products.
 * The product order is the same everywhere (selection order). "Show differences only" keeps the specifications whose
 * values differ; the product with the lowest CURRENT selling price is labelled "Lowest price".
 */
export function CompareTable() {
  const ready = useCompareReady();
  const ids = useCompareStore((s) => s.ids);
  const category = useCompareStore((s) => s.category);
  const remove = useCompareStore((s) => s.remove);
  const clear = useCompareStore((s) => s.clear);
  const { products, loaded } = useCompareProducts(ids);
  const [diffOnly, setDiffOnly] = useState(false);
  const [tab, setTab] = useState<string | null>(null);
  const headingId = useId();

  if (!ready || !loaded) {
    return (
      <div aria-busy="true" aria-label="Loading your comparison" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={cn(i > 1 && "max-lg:hidden")}>
            <div className="aspect-square animate-pulse rounded-card bg-surface-2" />
            <div className="mt-3 h-3 w-3/4 animate-pulse rounded bg-surface-2" />
            <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-surface-2" />
          </div>
        ))}
      </div>
    );
  }

  const settings = compareCategory(category);
  const selectionHref = category ? `/compare?category=${category}` : "/compare";

  if (products.length < 2 || !settings || !category) {
    return (
      <div className="rounded-card border border-line bg-surface px-6 py-14 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-pill bg-surface-2 text-ink">
          <ArrowLeftRight aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
        </span>
        <h2 className="mt-4 text-xl">Select at least 2 products to compare</h2>
        <p className="mx-auto mt-2 max-w-md">
          {products.length === 1
            ? `You have selected ${products[0].name}. Add one more ${settings?.name ?? ""} product to see them side by side.`
            : `Choose a category, then add 2 to ${COMPARE_MAX} in-stock products from it.`}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={selectionHref} className="btn btn-primary">
            <Plus aria-hidden="true" className="h-4 w-4" />
            Choose products
          </Link>
          <Link href="/shop" className="btn btn-outline">
            Back to shopping
          </Link>
        </div>
      </div>
    );
  }

  const rows = specTable(products, category);
  const shown = diffOnly ? rows.filter((row) => row.differs) : rows;
  // The chosen tab, or the first one when it is hidden by "Show differences only".
  const activeRow = shown.find((row) => row.label === tab) ?? shown[0];
  const lowest = lowestPriceIds(products);

  const clearAll = () => {
    clear();
    toast("Comparison cleared.");
  };

  return (
    <div>
      {/* Phones: the count in its own bar, the two controls under it. Desktop: one bar. */}
      <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-6 lg:rounded-card lg:border lg:border-line lg:bg-surface-2 lg:px-5 lg:py-1">
        <p className="rounded-card border border-line bg-surface-2 px-4 py-3 font-display font-bold lg:mr-auto lg:border-0 lg:bg-transparent lg:px-0 lg:py-2">
          <span className="tabular-nums">{products.length}</span> products
          <span className="font-sans font-medium text-muted"> · {settings.name}</span>
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-4 px-1 lg:gap-x-6 lg:px-0">
          <DiffToggle checked={diffOnly} onChange={setDiffOnly} />
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex min-h-tap items-center gap-1.5 text-sm font-semibold link-underline"
          >
            <Trash2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            Clear all
          </button>
        </div>
      </div>

      <ProductRow products={products} lowest={lowest} onRemove={remove} addHref={selectionHref} />

      <section aria-labelledby={headingId} className="mt-10 lg:mt-12">
        <h2 id={headingId} className="flex items-center gap-3 text-xl">
          <span aria-hidden="true" className="h-7 w-1 shrink-0 rounded-pill bg-accent" />
          Specifications
        </h2>
        {activeRow ? (
          <SpecTabs rows={shown} active={activeRow} onSelect={setTab} products={products} category={category} />
        ) : (
          <p className="mt-4 rounded-card border border-line bg-surface px-5 py-8 text-center">
            These products have the same value for every listed specification.
          </p>
        )}
      </section>

      {/* Side by side when both fit, otherwise stacked at full width: the labels never wrap or clip. */}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={`/category/${category}`} className="btn flex-auto whitespace-nowrap bg-surface-2 px-5 text-ink hover:bg-line sm:flex-none">
          <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
          Back to shopping
        </Link>
        <Link
          href={selectionHref}
          className="btn flex-auto whitespace-nowrap border border-accent/50 bg-accent/12 px-5 text-ink hover:bg-accent/20 sm:flex-none"
        >
          <ArrowLeftRight aria-hidden="true" className="h-4 w-4 shrink-0 text-accent-fg" />
          Change selection
        </Link>
      </div>
    </div>
  );
}

function DiffToggle({ checked, onChange }: { checked: boolean; onChange: (next: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex min-h-tap items-center gap-3 text-sm font-semibold"
    >
      Show differences only
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-pill transition-colors duration-200",
          checked ? "bg-accent" : "bg-muted",
        )}
      >
        <span
          className={cn(
            "absolute left-0.5 size-5 rounded-pill bg-white shadow-soft transition-[translate] duration-200",
            checked && "translate-x-5",
          )}
        />
      </span>
    </button>
  );
}

/**
 * The product cards. Below 1024px a scroll-snap carousel, full bleed so the next card peeks in from the screen edge,
 * with decorative position dots (the cards themselves are reachable by swipe, Tab and screen readers).
 * From 1024px a four-column grid; empty columns invite adding another product.
 */
function ProductRow({
  products,
  lowest,
  onRemove,
  addHref,
}: {
  products: WooProduct[];
  lowest: Set<number>;
  onRemove: (id: number) => void;
  addHref: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [dots, setDots] = useState({ show: false, active: 0 });

  // Dots only when the row overflows. Active dot: the first card in view, or the last one at the end of the row.
  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    const cards = list.querySelectorAll<HTMLElement>("[data-compare-card]");
    const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 0;
    const show = max > 1;
    let active = 0;
    if (show && list.scrollLeft >= max - 2) active = cards.length - 1;
    else if (step > 0) active = Math.round(list.scrollLeft / step);
    setDots((prev) => (prev.show === show && prev.active === active ? prev : { show, active }));
  }, []);

  useLayoutEffect(() => {
    measure();
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [measure, products.length]);

  const empty = COMPARE_MAX - products.length;

  return (
    <div className="mt-6 lg:mt-8">
      <ul
        ref={listRef}
        onScroll={measure}
        aria-label="Selected products"
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-px-4 px-4 pb-1 pt-4 scrollbar-none sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0"
      >
        {products.map((product) => (
          <CompareCard
            key={product.id}
            product={product}
            lowest={lowest.has(product.id)}
            onRemove={() => onRemove(product.id)}
          />
        ))}
        {Array.from({ length: empty }, (_, index) => (
          <li key={`empty-${index}`} aria-hidden={index > 0 || undefined} className="hidden lg:block">
            {index === 0 ? (
              <Link
                href={addHref}
                className="flex h-full min-h-64 flex-col items-center justify-center gap-3 rounded-card border border-dashed border-ink/20 px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-ink"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-pill bg-surface-2 text-ink">
                  <Plus aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                </span>
                Add a product
              </Link>
            ) : (
              <span className="block h-full min-h-64 rounded-card border border-dashed border-line" />
            )}
          </li>
        ))}
      </ul>
      {dots.show && (
        <div aria-hidden="true" className="mt-3 flex justify-center gap-2 lg:hidden">
          {products.map((product, index) => (
            <span
              key={product.id}
              className={cn("size-2 rounded-pill transition-colors", index === dots.active ? "bg-accent" : "bg-ink/20")}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/** One product: image (remove and wishlist on it), name, availability, price, Add to cart; View product on desktop. */
function CompareCard({ product, lowest, onRemove }: { product: WooProduct; lowest: boolean; onRemove: () => void }) {
  const state = getStockState(product);
  const off = discountPercent(product);
  const addRef = useRef<HTMLButtonElement>(null);
  const href = `/product/${product.slug}`;

  return (
    <li data-compare-card className="w-[44%] min-w-38 shrink-0 snap-start sm:w-[30%] lg:w-auto lg:min-w-0">
      <div
        className={cn(
          // White cards as in the client mockup; the lowest price gets a 2px Bright Cyan border, no tint (the blue
          // "View product" link would drop below 4.5:1 on a cyan tint).
          "relative flex h-full flex-col rounded-card border bg-surface p-2.5 sm:p-3",
          lowest ? "border-accent ring-1 ring-accent" : "border-line",
        )}
      >
        {lowest && (
          <span className="absolute -top-3 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-pill bg-accent px-2.5 py-1 text-xs font-bold text-accent-ink">
            <Crown aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
            Lowest price
          </span>
        )}
        <div className="relative">
          <Link
            href={href}
            tabIndex={-1}
            aria-hidden="true"
            className="relative block aspect-[4/3] overflow-hidden rounded-[10px] bg-surface"
          >
            <ProductImage
              src={product.images[0]?.src ?? ""}
              alt=""
              category={product.categories[0]?.slug}
              label={product.name}
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 30vw, 45vw"
              className={cn(state === "out" && "opacity-60")}
            />
          </Link>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${product.name} from compare`}
            className="group/remove absolute left-0 top-0 z-10 inline-flex size-tap items-center justify-center rounded-pill"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-pill bg-surface text-ink shadow-soft transition-colors group-hover/remove:text-sale">
              <X aria-hidden="true" className="h-4 w-4" />
            </span>
          </button>
          <WishlistButton
            productId={product.id}
            productName={product.name}
            variant="compact"
            className="absolute right-0 top-0"
          />
        </div>
        <Link
          href={href}
          className="mt-3 line-clamp-4 text-sm font-semibold leading-snug text-ink hover:text-link sm:line-clamp-3 lg:line-clamp-2 lg:text-base"
        >
          {product.name}
        </Link>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs">
          <span
            aria-hidden="true"
            className={cn(
              "size-2 shrink-0 rounded-pill",
              state === "out" ? "bg-muted" : state === "low" ? "bg-sale" : "bg-success",
            )}
          />
          <span className={state === "out" ? "text-muted" : state === "in" ? "text-success" : "text-sale"}>
            {stockLabel(product)}
          </span>
        </p>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className={cn("price text-base lg:text-lg", isOnSale(product) && "text-sale")}>
            <span className="sr-only">Price </span>
            {formatPKR(getPrice(product))}
          </span>
          {isOnSale(product) && (
            <s className="text-xs tabular-nums text-muted">
              <span className="sr-only">Original price </span>
              {formatPKR(getRegularPrice(product))}
            </s>
          )}
          {off > 0 && (
            <span className="rounded-pill bg-sale/10 px-2 py-0.5 text-xs font-bold text-sale tabular-nums">
              {off}% off
            </span>
          )}
        </div>
        <div className="mt-auto pt-3">
          {state === "out" ? (
            <span aria-disabled="true" className="btn btn-outline w-full cursor-not-allowed px-2.5 opacity-50">
              Out of stock
            </span>
          ) : (
            <button
              ref={addRef}
              type="button"
              onClick={() => addToCart(product, 1, addRef.current)}
              className="btn btn-primary relative w-full gap-1.5 whitespace-nowrap px-2.5"
            >
              <ShoppingBag aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              Add to cart
              <span className="sr-only">: {product.name}</span>
            </button>
          )}
          <Link
            href={href}
            className="mt-1 hidden min-h-tap items-center justify-center text-sm font-semibold link-underline lg:flex"
          >
            View product
            <span className="sr-only">: {product.name}</span>
          </Link>
        </div>
      </div>
    </li>
  );
}

/**
 * Specification tabs (WAI-ARIA tabs: arrow keys, Home and End move and select) and the selected specification.
 * The tab row scrolls sideways when it does not fit (always on phones); the selected tab is Bright Cyan.
 */
function SpecTabs({
  rows,
  active,
  onSelect,
  products,
  category,
}: {
  rows: SpecTableRow[];
  active: SpecTableRow;
  onSelect: (label: string) => void;
  products: WooProduct[];
  category: string;
}) {
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const activeIndex = Math.max(0, rows.indexOf(active));
  const tabId = (index: number) => `${baseId}-tab-${index}`;
  const panelId = `${baseId}-panel`;

  // Bring the selected tab fully into view inside its row, without scrolling the page.
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.children[activeIndex] as HTMLElement | undefined;
    if (!list || !tab) return;
    const pad = parseFloat(getComputedStyle(list).paddingLeft) || 0;
    const start = tab.offsetLeft - pad;
    const end = tab.offsetLeft + tab.offsetWidth + pad - list.clientWidth;
    const left = start < list.scrollLeft ? start : end > list.scrollLeft ? end : null;
    if (left !== null) list.scrollTo({ left, behavior: reducedMotion() ? "auto" : "smooth" });
  }, [activeIndex]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = rows.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = activeIndex === last ? 0 : activeIndex + 1;
    else if (event.key === "ArrowLeft") next = activeIndex === 0 ? last : activeIndex - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    onSelect(rows[next].label);
    document.getElementById(tabId(next))?.focus();
  };

  return (
    <>
      <div
        ref={listRef}
        role="tablist"
        aria-label="Specifications"
        onKeyDown={onKeyDown}
        className="relative -mx-4 mt-4 flex gap-2 overflow-x-auto overscroll-x-contain px-4 py-1 scrollbar-none sm:-mx-6 sm:px-6 lg:mx-0 lg:gap-1 lg:rounded-card lg:border lg:border-line lg:bg-surface-2 lg:p-1"
      >
        {rows.map((row, index) => {
          const Icon = specIcon(row.label, category);
          const selected = index === activeIndex;
          return (
            <button
              key={row.label}
              id={tabId(index)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelect(row.label)}
              className={cn(
                "inline-flex min-h-tap shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border px-4 text-sm font-semibold transition-colors lg:grow",
                selected
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-line bg-surface text-ink hover:border-ink/30 lg:border-transparent lg:bg-transparent lg:hover:border-transparent lg:hover:bg-surface",
              )}
            >
              <Icon aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              {row.label}
            </button>
          );
        })}
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={tabId(activeIndex)} tabIndex={0} className="mt-4 rounded-card">
        <ul className="grid gap-3 lg:grid-cols-4 lg:gap-4">
          {products.map((product, index) => (
            <SpecCard key={product.id} product={product} label={active.label} value={active.values[index]} />
          ))}
        </ul>
      </div>
    </>
  );
}

/**
 * One product's value for the selected specification. Phones: image left, name and value right (the specification
 * name is read out but not shown; the tab shows it). Desktop: image and name, a Soft Cool Gray bar with the
 * specification name, then the value.
 */
function SpecCard({ product, label, value }: { product: WooProduct; label: string; value: string }) {
  return (
    <li className="relative flex items-center gap-3 rounded-card border border-line bg-surface p-3 lg:flex-col lg:items-stretch">
      <div className="flex shrink-0 items-center gap-3">
        <span
          aria-hidden="true"
          className="relative block aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-[10px] bg-surface lg:w-18"
        >
          <ProductImage src={product.images[0]?.src ?? ""} alt="" category={product.categories[0]?.slug} sizes="80px" />
        </span>
        <p className="line-clamp-3 text-sm font-bold leading-snug text-ink max-lg:hidden">{product.name}</p>
      </div>
      <div className="min-w-0 flex-1">
        <p className="line-clamp-3 text-sm font-bold leading-snug text-ink lg:hidden">{product.name}</p>
        <p className="text-sm font-semibold text-ink max-lg:sr-only lg:rounded-lg lg:bg-surface-2 lg:px-3 lg:py-1.5">
          {label}
        </p>
        <p
          className={cn(
            "mt-1 text-sm [overflow-wrap:anywhere] lg:mt-2 lg:px-3",
            value === NOT_SPECIFIED ? "text-muted" : "text-ink",
          )}
        >
          {value}
        </p>
      </div>
    </li>
  );
}
