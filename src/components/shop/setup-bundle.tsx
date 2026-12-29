"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { SETUP_BUNDLE } from "@/config/home";
import { addManyToCart } from "@/lib/cart-actions";
import { formatPKR, getPrice } from "@/lib/price";
import { getStockState } from "@/lib/stock";
import { useLiveStocks } from "@/lib/use-live-stock";
import { ProductImage } from "@/components/product/product-image";

/**
 * "Build your setup": one of each product, tick or untick, live total, one button adds them all.
 * Out-of-stock items (live stock, including the demo simulator) are unticked and disabled.
 * A white card on the Off-White page (charcoal in Dark Mode); item cards sit on Soft Cool Gray, the checkboxes and
 * the add button are Electric Blue (R5 palette).
 * WordPress: a front-page ACF relationship field; "Add all" posts each item to `?add-to-cart=` (or a bundle plugin).
 */
export function SetupBundle({ products: initial }: { products: WooProduct[] }) {
  const products = useLiveStocks(initial);
  const [unticked, setUnticked] = useState<Set<number>>(() => new Set());
  const buttonRef = useRef<HTMLButtonElement>(null);

  const isOut = (p: WooProduct) => getStockState(p) === "out";
  const selected = products.filter((p) => !isOut(p) && !unticked.has(p.id));
  const total = selected.reduce((sum, p) => sum + getPrice(p), 0);
  const fullPrice = products.filter((p) => !isOut(p)).reduce((sum, p) => sum + getPrice(p), 0);

  const toggle = (id: number) =>
    setUnticked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  if (products.length === 0) return null;

  return (
    <section aria-labelledby="home-bundle" className="container-page py-12 lg:py-16" data-anim="reveal">
      <div className="card grid gap-8 p-5 text-ink sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:p-12">
        <div className="flex flex-col">
          <p className="eyebrow text-accent-fg">{SETUP_BUNDLE.eyebrow}</p>
          <h2 id="home-bundle" className="mt-2 text-2xl text-ink lg:text-3xl">
            {SETUP_BUNDLE.title}
          </h2>
          <p className="mt-3 max-w-md text-ink">{SETUP_BUNDLE.body}</p>

          <div className="mt-6 border-t border-line pt-6 lg:mt-8">
            <p className="text-sm font-semibold text-ink" aria-live="polite">
              {selected.length} of {products.length} selected
              {selected.length < products.length && fullPrice > total && (
                <span> · {formatPKR(fullPrice)} for everything in stock</span>
              )}
            </p>
            <p className="mt-1 flex items-baseline gap-2">
              <span className="text-sm font-semibold text-ink">Total</span>
              <span className="price text-2xl text-ink lg:text-3xl">{formatPKR(total)}</span>
            </p>
            <button
              ref={buttonRef}
              type="button"
              className="btn btn-primary mt-5 h-12 w-full sm:w-auto"
              disabled={selected.length === 0}
              data-magnetic
              onClick={() => addManyToCart(selected, buttonRef.current)}
            >
              <ShoppingBag aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.75} />
              {selected.length === 0
                ? "Select at least one item"
                : `Add ${selected.length} ${selected.length === 1 ? "item" : "items"} to cart`}
            </button>
            <p className="mt-3 text-xs text-ink">Each item keeps its own warranty.</p>
          </div>
        </div>

        <fieldset className="lg:self-center">
          <legend className="sr-only">Choose the items for your setup</legend>
          <ul className="grid gap-3 sm:grid-cols-2">
            {products.map((product) => {
              const out = isOut(product);
              const checked = !out && !unticked.has(product.id);
              const inputId = `bundle-${product.id}`;
              return (
                <li
                  key={product.id}
                  className="relative flex gap-3 rounded-card border border-ink/20 bg-surface-2 p-3 transition-colors has-[:checked]:border-accent"
                >
                  <div className="relative aspect-square w-24 shrink-0 self-start overflow-hidden rounded-[10px] bg-white">
                    <ProductImage
                      src={product.images[0]?.src ?? ""}
                      alt={product.images[0]?.alt ?? product.name}
                      category={product.categories[0]?.slug}
                      sizes="96px"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="text-xs text-ink">{product.categories[0]?.name}</p>
                    <Link
                      href={`/product/${product.slug}`}
                      className="mt-0.5 line-clamp-2 text-sm font-semibold text-ink [text-wrap:pretty] hover:underline"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 price text-sm text-ink">{formatPKR(getPrice(product))}</p>
                    <label
                      htmlFor={inputId}
                      className="mt-auto flex min-h-tap cursor-pointer items-center gap-2.5 pt-2 text-sm text-ink has-[:disabled]:cursor-not-allowed"
                    >
                      <span className="relative inline-flex size-5 shrink-0">
                        <input
                          id={inputId}
                          type="checkbox"
                          checked={checked}
                          disabled={out}
                          onChange={() => toggle(product.id)}
                          aria-label={`Include ${product.name}`}
                          className="peer size-5 cursor-pointer appearance-none rounded-[5px] border border-ink/20 bg-transparent transition-colors checked:border-blue checked:bg-blue disabled:cursor-not-allowed disabled:opacity-50"
                        />
                        <Check
                          aria-hidden="true"
                          strokeWidth={3}
                          className="pointer-events-none absolute inset-0 m-auto h-3.5 w-3.5 text-white opacity-0 peer-checked:opacity-100"
                        />
                      </span>
                      {out ? "Out of stock" : checked ? "Included" : "Not included"}
                    </label>
                  </div>
                </li>
              );
            })}
          </ul>
        </fieldset>
      </div>
    </section>
  );
}
