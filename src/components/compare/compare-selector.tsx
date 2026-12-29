"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Plus } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { COMPARE_MAX } from "@/config/compare";
import { getProducts } from "@/lib/api";
import { cn } from "@/lib/cn";
import { toggleCompare } from "@/lib/compare-actions";
import { useHydrated } from "@/lib/hooks";
import { getStockState, stockLabel } from "@/lib/stock";
import { useLiveStocks } from "@/lib/use-live-stock";
import { useCompareReady, useCompareStore } from "@/store/compare-store";
import { ProductImage } from "@/components/product/product-image";
import { Price } from "@/components/ui/price";

type Option = { slug: string; name: string };

const writeUrl = (slug: string | null) =>
  window.history.replaceState(window.history.state, "", slug ? `/compare?category=${slug}` : "/compare");

/**
 * Compare page, step 1: a standard (flat) category dropdown, then that category's products with an Add to compare
 * action each. Products from different categories are never mixed: switching category while products from another
 * one are selected asks the shopper to clear the selection first. The selection shows in the sticky tray.
 */
export function CompareSelector({
  categories,
  initialCategory,
  initialProducts,
}: {
  categories: Option[];
  initialCategory: string | null;
  initialProducts: WooProduct[];
}) {
  const ready = useCompareReady();
  const ids = useCompareStore((s) => s.ids);
  const selectedCategory = useCompareStore((s) => s.category);
  const clear = useCompareStore((s) => s.clear);
  const [category, setCategory] = useState(initialCategory);
  const [items, setItems] = useState(initialProducts);
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const requestRef = useRef(0);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const products = useLiveStocks(items);

  const show = useCallback(async (slug: string | null) => {
    setCategory(slug);
    writeUrl(slug);
    const request = ++requestRef.current;
    if (!slug) {
      setItems([]);
      return;
    }
    setLoading(true);
    const page = await getProducts({ category: slug, perPage: 100 });
    if (request !== requestRef.current) return;
    setItems(page.items);
    setLoading(false);
  }, []);

  // Opened from the navbar with no category in the URL: show the category of the saved selection.
  const autoOpened = useRef(false);
  useEffect(() => {
    if (!ready || autoOpened.current) return;
    autoOpened.current = true;
    const saved = useCompareStore.getState().category;
    if (!initialCategory && saved) void show(saved);
  }, [ready, initialCategory, show]);

  useEffect(() => {
    if (pending) confirmRef.current?.focus();
  }, [pending]);

  const onSelect = (slug: string) => {
    if (slug === category) return;
    if (ids.length > 0 && selectedCategory && selectedCategory !== slug) {
      setPending(slug);
      return;
    }
    setPending(null);
    void show(slug);
  };

  const nameOf = (slug: string | null) => categories.find((c) => c.slug === slug)?.name ?? "";
  const mismatch = ready && !pending && ids.length > 0 && category && selectedCategory && selectedCategory !== category;

  return (
    <div>
      <div className="max-w-sm">
        <label htmlFor="compare-category" className="block text-sm font-semibold">
          Category
        </label>
        <div className="relative mt-2">
          <select
            id="compare-category"
            value={category ?? ""}
            onChange={(event) => onSelect(event.target.value)}
            className="h-tap w-full cursor-pointer appearance-none rounded-pill border border-ink/20 bg-bg pl-4 pr-10 font-display text-sm font-bold text-ink hover:border-ink focus:border-primary"
          >
            <option value="" disabled>
              Choose a category
            </option>
            {categories.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.name}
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

      {pending && (
        <div role="alert" className="mt-5 max-w-2xl rounded-card border border-accent bg-accent/5 p-4 sm:p-5">
          <p className="font-semibold">
            You are comparing {nameOf(selectedCategory)}. Products from different categories cannot be mixed.
          </p>
          <p className="mt-1 text-sm">
            Clear your current selection ({ids.length} {ids.length === 1 ? "product" : "products"}) to compare{" "}
            {nameOf(pending)} instead?
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              ref={confirmRef}
              type="button"
              onClick={() => {
                const next = pending;
                clear();
                setPending(null);
                void show(next);
              }}
              className="btn btn-primary"
            >
              Clear and show {nameOf(pending)}
            </button>
            <button type="button" onClick={() => setPending(null)} className="btn btn-outline">
              Keep {nameOf(selectedCategory)}
            </button>
          </div>
        </div>
      )}

      {mismatch && (
        <div className="mt-5 flex max-w-2xl flex-wrap items-center gap-x-4 gap-y-2 rounded-card border border-line bg-surface p-4 text-sm">
          <p className="flex-1 basis-64">
            Your comparison has {nameOf(selectedCategory)} products. Clear it to compare {nameOf(category)}.
          </p>
          <button type="button" onClick={() => void show(selectedCategory)} className="font-semibold link-underline">
            Show {nameOf(selectedCategory)}
          </button>
          <button type="button" onClick={clear} className="font-semibold link-underline">
            Clear selection
          </button>
        </div>
      )}

      <h2 className="sr-only">{category ? `${nameOf(category)} you can compare` : "Products"}</h2>
      {!category ? (
        <p className="mt-8 rounded-card border border-line bg-surface px-6 py-12 text-center">
          Choose a category above to see the products you can compare.
        </p>
      ) : loading ? (
        <ul aria-busy="true" aria-label="Loading products" className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <li key={i}>
              <div className="aspect-square animate-pulse rounded-card bg-surface-2" />
              <div className="mt-3 h-3 w-3/4 animate-pulse rounded bg-surface-2" />
              <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-surface-2" />
            </li>
          ))}
        </ul>
      ) : products.length === 0 ? (
        <div className="mt-8 rounded-card border border-line bg-surface px-6 py-12 text-center">
          <p className="font-display text-lg font-bold">No products in {nameOf(category)} yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm">
            We are adding products to this category. Pick another category, or explore our full collection.
          </p>
          <Link href="/shop" className="btn btn-outline mt-6">
            Shop all products
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-8 text-sm text-muted" aria-live="polite">
            {products.length} {products.length === 1 ? "product" : "products"} in {nameOf(category)}. Select 2 to{" "}
            {COMPARE_MAX} in-stock products.
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <li key={product.id}>
                <CandidateCard product={product} category={category} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

/** Image, name, current price, stock and the Add to compare (+) / Added (✓) action. */
function CandidateCard({ product, category }: { product: WooProduct; category: string }) {
  const hydrated = useHydrated();
  const selected = useCompareStore((s) => s.ids.includes(product.id));
  const count = useCompareStore((s) => s.ids.length);
  const isSelected = hydrated && selected;
  const out = getStockState(product) === "out";
  const full = hydrated && !selected && count >= COMPARE_MAX;
  const disabled = out || full;
  const label = isSelected ? "Added" : out ? "Out of stock" : full ? `Compare full (${COMPARE_MAX})` : "Add to compare";

  return (
    <article className="relative flex h-full flex-col">
      <Link
        href={`/product/${product.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          "relative block aspect-square overflow-hidden rounded-card bg-surface ring-2 ring-transparent transition-shadow",
          isSelected && "ring-primary",
          out && "[&_img]:opacity-60",
        )}
      >
        <ProductImage
          src={product.images[0]?.src ?? ""}
          alt=""
          category={product.categories[0]?.slug}
          label={product.name}
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 30vw, 50vw"
        />
        {isSelected && (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-pill bg-accent px-2.5 py-1 text-xs font-bold text-accent-ink">
            <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.5} />
            Added
          </span>
        )}
      </Link>
      <h3 className="mt-3 font-sans text-sm font-semibold leading-snug tracking-normal sm:text-base">
        <Link href={`/product/${product.slug}`} className="line-clamp-2 hover:text-link">
          {product.name}
        </Link>
      </h3>
      <Price product={product} className="mt-1" />
      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
        <span
          aria-hidden="true"
          className={cn("size-2 rounded-pill", out ? "bg-muted" : getStockState(product) === "low" ? "bg-sale" : "bg-success")}
        />
        {stockLabel(product)}
      </p>
      <div className="mt-auto pt-3">
        <button
          type="button"
          disabled={disabled}
          aria-pressed={isSelected}
          onClick={() =>
            toggleCompare({
              id: product.id,
              name: product.name,
              stock_quantity: product.stock_quantity,
              stock_status: product.stock_status,
              low_stock_amount: product.low_stock_amount,
              category,
            })
          }
          className={cn(
            "btn w-full px-3",
            isSelected ? "border border-accent bg-primary text-primary-ink hover:bg-primary-hover" : "btn-outline",
          )}
        >
          {isSelected ? (
            <Check aria-hidden="true" className="h-4 w-4" strokeWidth={2.25} />
          ) : (
            !disabled && <Plus aria-hidden="true" className="h-4 w-4" strokeWidth={2.25} />
          )}
          {label}
          {/* The accessible name starts with the visible text (WCAG 2.5.3); this adds the product and the reason. */}
          <span className="sr-only">
            {isSelected
              ? ` to compare: ${product.name}`
              : `: ${product.name}${out ? " cannot be compared" : full ? ". Remove a product from your comparison to add this one" : ""}`}
          </span>
        </button>
      </div>
    </article>
  );
}
