"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { getProductsByIds } from "@/lib/api";
import { addManyToCart } from "@/lib/cart-actions";
import { getStockState } from "@/lib/stock";
import { STOCK_SIM_EVENT } from "@/lib/stock-simulator";
import { toast } from "@/store/toast-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { ProductCard } from "@/components/product/product-card";

const subscribeHydration = (callback: () => void) => useWishlistStore.persist.onFinishHydration(callback);

function useWishlistHydrated(): boolean {
  return useSyncExternalStore(
    subscribeHydration,
    () => useWishlistStore.persist.hasHydrated(),
    () => false,
  );
}

/**
 * Saved products (this browser only), newest first. Un-hearting a card removes it from the grid.
 * WordPress: YITH WooCommerce Wishlist page (`[yith_wcwl_wishlist]`) styled with the same card.
 */
export function WishlistView() {
  const hydrated = useWishlistHydrated();
  const ids = useWishlistStore((s) => s.ids);
  const [products, setProducts] = useState<Map<number, WooProduct>>(() => new Map());
  const [loaded, setLoaded] = useState(false);
  const addRef = useRef<HTMLButtonElement>(null);
  const idsKey = ids.join(",");

  useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;
    const load = async () => {
      const list = idsKey ? await getProductsByIds(idsKey.split(",").map(Number)) : [];
      if (cancelled) return;
      setProducts((prev) => {
        const next = new Map(prev);
        list.forEach((p) => next.set(p.id, p));
        return next;
      });
      setLoaded(true);
    };
    void load();
    window.addEventListener(STOCK_SIM_EVENT, load);
    return () => {
      cancelled = true;
      window.removeEventListener(STOCK_SIM_EVENT, load);
    };
  }, [hydrated, idsKey]);

  if (!hydrated || (!loaded && ids.length > 0)) {
    return (
      <div aria-busy="true" aria-label="Loading your wishlist" className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i}>
            <div className="aspect-square animate-pulse rounded-card bg-surface" />
            <div className="mt-3 h-3 w-1/3 animate-pulse rounded bg-surface" />
            <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-surface" />
          </div>
        ))}
      </div>
    );
  }

  const saved = ids.map((id) => products.get(id)).filter((p): p is WooProduct => Boolean(p));

  if (saved.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center py-10 text-center lg:py-16">
        <span className="inline-flex size-16 items-center justify-center rounded-pill bg-surface text-muted">
          <Heart aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
        </span>
        <h2 className="mt-5 text-xl">Your wishlist is empty</h2>
        <p className="mt-2 text-muted">
          Tap the heart on any product to save it here. Saved items stay in this browser, no account needed.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/shop" className="btn btn-primary">
            Browse the shop
          </Link>
          <Link href="/deals" className="btn btn-outline">
            See current deals
          </Link>
        </div>
      </div>
    );
  }

  const available = saved.filter((p) => getStockState(p) !== "out");

  const clearAll = () => {
    const previous = useWishlistStore.getState().ids;
    useWishlistStore.getState().clear();
    toast("Wishlist cleared.", {
      action: { label: "Undo", onClick: () => useWishlistStore.setState({ ids: previous }) },
    });
  };

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between lg:mb-8">
        <p className="text-sm text-muted" aria-live="polite">
          {saved.length} saved {saved.length === 1 ? "item" : "items"}
          {available.length < saved.length && ` · ${saved.length - available.length} out of stock`}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button type="button" className="btn btn-outline" onClick={clearAll}>
            Clear wishlist
          </button>
          <button
            ref={addRef}
            type="button"
            className="btn btn-primary"
            disabled={available.length === 0}
            onClick={() => addManyToCart(available, addRef.current)}
          >
            <ShoppingBag aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={1.75} />
            {available.length === 0 ? "Nothing in stock to add" : `Add ${available.length} in stock to cart`}
          </button>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {saved.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </>
  );
}
