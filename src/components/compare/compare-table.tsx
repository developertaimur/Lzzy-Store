"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowLeftRight, Crown, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { COMPARE_MAX, NOT_SPECIFIED } from "@/config/compare";
import { addToCart } from "@/lib/cart-actions";
import { cn } from "@/lib/cn";
import { compareCategory, lowestPriceIds, specTable } from "@/lib/compare";
import { discountPercent, formatPKR, getPrice, getRegularPrice, isOnSale } from "@/lib/price";
import { getStockState, stockLabel } from "@/lib/stock";
import { useCompareReady, useCompareStore } from "@/store/compare-store";
import { toast } from "@/store/toast-store";
import { ProductImage } from "@/components/product/product-image";
import { useCompareProducts } from "./use-compare-products";

/**
 * Compare page, step 2: the selected products side by side (2 to 4 columns) with price, availability and the
 * category's specification rows. "Show Differences Only" hides rows where every product has the same value; the
 * product with the lowest CURRENT selling price is labelled "Lowest Price". On narrow screens the table scrolls
 * sideways with the specification names pinned on the left.
 */
export function CompareTable() {
  const ready = useCompareReady();
  const ids = useCompareStore((s) => s.ids);
  const category = useCompareStore((s) => s.category);
  const remove = useCompareStore((s) => s.remove);
  const clear = useCompareStore((s) => s.clear);
  const { products, loaded } = useCompareProducts(ids);
  const [diffOnly, setDiffOnly] = useState(false);

  if (!ready || !loaded) {
    return (
      <div aria-busy="true" aria-label="Loading your comparison" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={cn(i > 1 && "max-lg:hidden")}>
            <div className="aspect-square animate-pulse rounded-card bg-surface" />
            <div className="mt-3 h-3 w-3/4 animate-pulse rounded bg-surface" />
            <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-surface" />
          </div>
        ))}
      </div>
    );
  }

  const settings = compareCategory(category);
  const selectionHref = category ? `/compare?category=${category}` : "/compare";

  if (products.length < 2 || !settings || !category) {
    return (
      <div className="rounded-card bg-surface px-6 py-14 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-pill bg-bg text-muted">
          <ArrowLeftRight aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
        </span>
        <h2 className="mt-4 text-xl">Select at least 2 products to compare</h2>
        <p className="mx-auto mt-2 max-w-md text-muted">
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
  const lowest = lowestPriceIds(products);

  const clearAll = () => {
    clear();
    toast("Comparison cleared.");
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-card bg-surface px-4 py-2 sm:px-5">
        <p className="mr-auto py-2 font-display font-bold">
          <span className="tabular-nums">{products.length}</span> Products
          <span className="font-sans font-normal text-muted"> · {settings.name}</span>
        </p>
        <DiffToggle checked={diffOnly} onChange={setDiffOnly} />
        <button type="button" onClick={clearAll} className="inline-flex min-h-tap items-center gap-1.5 text-sm font-medium link-underline">
          <Trash2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          Clear All
        </button>
      </div>

      {/* `relative` keeps screen-reader-only text inside the scroll box (no page-wide horizontal scroll). */}
      <div
        role="region"
        aria-label="Comparison table (scrolls sideways on small screens)"
        tabIndex={0}
        className="relative mt-4 overflow-x-auto overscroll-x-contain rounded-card focus-visible:outline-offset-4"
      >
        <table className="w-full table-fixed border-separate border-spacing-0 text-sm" style={{ minWidth: `${7.5 + products.length * 10.5}rem` }}>
          <caption className="sr-only">
            Comparison of {products.length} {settings.name} products{diffOnly ? ", differences only" : ""}
          </caption>
          <colgroup>
            <col className="w-[7.5rem] sm:w-44" />
            {products.map((p) => (
              <col key={p.id} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 z-20 bg-bg pb-4 pr-3 pt-5 text-left align-bottom">
                <span className="font-display text-base font-bold sm:text-lg">Specifications</span>
              </th>
              {products.map((product) => (
                <th scope="col" key={product.id} className="px-1.5 pb-4 pt-5 text-left align-top font-normal sm:px-2">
                  <ProductHeader product={product} lowest={lowest.has(product.id)} onRemove={() => remove(product.id)} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="sticky left-0 z-20 border-t border-line bg-bg py-3 pr-3 text-left align-top font-medium text-muted">
                  {row.label}
                </th>
                {row.values.map((value, index) => (
                  <td
                    key={products[index].id}
                    className={cn(
                      "border-t border-line px-3 py-3 align-top sm:px-4",
                      value === NOT_SPECIFIED ? "text-muted" : "text-ink",
                    )}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={products.length + 1} className="border-t border-line px-3 py-8 text-center text-muted">
                  These products have the same value for every listed specification.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={`/category/${category}`} className="btn btn-outline">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to shopping
        </Link>
        <Link href={selectionHref} className="btn btn-outline">
          {products.length < COMPARE_MAX ? "Add more products" : "Change selection"}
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
      className="inline-flex min-h-tap items-center gap-3 text-sm font-medium"
    >
      Show Differences Only
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-pill transition-colors duration-200",
          checked ? "bg-olive" : "bg-muted",
        )}
      >
        <span
          className={cn(
            "absolute left-0.5 size-5 rounded-pill bg-bg shadow-soft transition-[translate] duration-200",
            checked && "translate-x-5",
          )}
        />
      </span>
    </button>
  );
}

/** Column header: image, name, availability, price (with original price and discount), actions. */
function ProductHeader({ product, lowest, onRemove }: { product: WooProduct; lowest: boolean; onRemove: () => void }) {
  const state = getStockState(product);
  const off = discountPercent(product);
  const addRef = useRef<HTMLButtonElement>(null);
  const href = `/product/${product.slug}`;

  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-card border p-2.5 sm:p-3",
        lowest ? "border-olive bg-olive/10" : "border-line",
      )}
    >
      {lowest && (
        <span className="absolute -top-3 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-pill bg-olive px-2.5 py-1 text-xs font-bold text-olive-ink">
          <Crown aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
          Lowest Price
        </span>
      )}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${product.name} from compare`}
        className="absolute right-1 top-1 z-10 inline-flex size-9 items-center justify-center rounded-pill bg-bg/90 text-ink shadow-soft transition-colors hover:bg-surface"
      >
        <X aria-hidden="true" className="h-4 w-4" />
      </button>
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-square overflow-hidden rounded-[10px] bg-surface">
        <ProductImage
          src={product.images[0]?.src ?? ""}
          alt=""
          category={product.categories[0]?.slug}
          label={product.name}
          sizes="(min-width: 1024px) 240px, 160px"
          className={cn(state === "out" && "opacity-60")}
        />
      </Link>
      <Link href={href} className="mt-3 line-clamp-3 font-medium leading-snug text-ink hover:text-olive sm:line-clamp-2">
        {product.name}
      </Link>
      <p className="mt-1.5 flex items-center gap-1.5 text-xs">
        <span
          aria-hidden="true"
          className={cn("size-2 shrink-0 rounded-pill", state === "out" ? "bg-sale" : state === "low" ? "bg-[#C08A3E]" : "bg-success")}
        />
        <span className={state === "out" ? "text-sale" : state === "in" ? "text-success" : "text-ink"}>{stockLabel(product)}</span>
      </p>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className={cn("price text-base sm:text-lg", isOnSale(product) && "text-sale")}>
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
          <span className="rounded-pill bg-sale/10 px-2 py-0.5 text-xs font-bold text-sale tabular-nums">{off}% OFF</span>
        )}
      </div>
      <div className="mt-auto pt-3">
        {state === "out" ? (
          <span aria-disabled="true" className="btn btn-outline w-full cursor-not-allowed px-3 opacity-50">
            Out of stock
          </span>
        ) : (
          <button
            ref={addRef}
            type="button"
            onClick={() => addToCart(product, 1, addRef.current)}
            className="btn btn-primary relative w-full px-3"
          >
            <ShoppingBag aria-hidden="true" className="h-4 w-4 max-sm:hidden" strokeWidth={1.75} />
            Add to cart
            <span className="sr-only">: {product.name}</span>
          </button>
        )}
        <Link href={href} className="mt-1 flex min-h-tap items-center justify-center text-sm font-medium link-underline">
          View product
          <span className="sr-only">: {product.name}</span>
        </Link>
      </div>
    </div>
  );
}
