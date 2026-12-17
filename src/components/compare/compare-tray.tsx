"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeftRight, ArrowRight, ChevronUp, Trash2, X } from "lucide-react";
import { COMPARE_MAX, COMPARE_MIN } from "@/config/compare";
import { cn } from "@/lib/cn";
import { compareCategory } from "@/lib/compare";
import { formatPKR, getPrice } from "@/lib/price";
import { useCompareReady, useCompareStore } from "@/store/compare-store";
import { toast } from "@/store/toast-store";
import { ProductImage } from "@/components/product/product-image";
import { useCompareProducts } from "./use-compare-products";

/** The comparison page has its own controls; the purchase flow stays uncluttered. */
const HIDDEN_ON = ["/compare/view", "/cart", "/checkout", "/order-success"];

/**
 * Sticky bottom selection tray, shown while at least one product is picked (client recommendation: sticky bottom
 * tray on desktop, compact bottom bar on mobile that expands to show the products). Its height is published as
 * --lz-tray-h so the page, the WhatsApp button and toasts move up instead of hiding behind it.
 */
export function CompareTray() {
  const pathname = usePathname();
  const ready = useCompareReady();
  const ids = useCompareStore((s) => s.ids);
  const category = useCompareStore((s) => s.category);
  const remove = useCompareStore((s) => s.remove);
  const clear = useCompareStore((s) => s.clear);
  const { products } = useCompareProducts(ids);
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const listId = useId();

  const visible = ready && ids.length > 0 && !HIDDEN_ON.some((path) => pathname.startsWith(path));

  useEffect(() => {
    const root = document.documentElement;
    const node = ref.current;
    if (!visible || !node) return;
    const observer = new ResizeObserver(() => root.style.setProperty("--lz-tray-h", `${node.offsetHeight}px`));
    observer.observe(node);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--lz-tray-h");
    };
  }, [visible]);

  if (!visible) return null;

  const count = ids.length;
  const categoryName = compareCategory(category)?.name;
  const canCompare = count >= COMPARE_MIN;

  const clearAll = () => {
    clear();
    toast("Comparison cleared.");
  };

  return (
    <aside
      ref={ref}
      aria-label="Compare products"
      data-compare-tray
      className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal-line bg-charcoal pb-[env(safe-area-inset-bottom)] text-ivory shadow-drawer"
    >
      <div className="container-page flex flex-wrap items-center gap-x-3 gap-y-3 py-2.5 lg:flex-nowrap lg:gap-x-5 lg:py-3.5">
        <div className="order-1 flex min-w-0 flex-1 items-center gap-3 lg:w-52 lg:flex-none">
          <span aria-hidden="true" className="hidden size-10 shrink-0 items-center justify-center rounded-pill bg-charcoal-2 text-olive-on-dark sm:inline-flex">
            <ArrowLeftRight className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold sm:text-base">Compare Products</p>
            <p className="truncate text-xs text-ivory-muted">
              <span className="tabular-nums">
                {count} of {COMPARE_MAX}
              </span>{" "}
              selected{categoryName && ` · ${categoryName}`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls={listId}
          aria-label={expanded ? "Hide selected products" : "Show selected products"}
          className="order-2 inline-flex size-tap shrink-0 items-center justify-center rounded-pill text-ivory-muted hover:text-ivory lg:hidden"
        >
          <ChevronUp aria-hidden="true" className={cn("h-5 w-5 transition-transform duration-200", expanded && "rotate-180")} />
        </button>

        <ul
          id={listId}
          aria-label="Selected products"
          className={cn(
            "order-4 grid w-full grid-cols-2 gap-2 sm:grid-cols-4 lg:order-2 lg:flex lg:w-auto lg:min-w-0 lg:flex-1 lg:gap-3",
            !expanded && "max-lg:hidden",
          )}
        >
          {products.map((product) => (
            <li key={product.id} className="flex min-w-0 items-center gap-2 rounded-card bg-charcoal-2 p-1.5 lg:flex-1 lg:basis-0">
              <span className="relative size-11 shrink-0 overflow-hidden rounded-[10px] bg-ivory">
                <ProductImage
                  src={product.images[0]?.src ?? ""}
                  alt=""
                  category={product.categories[0]?.slug}
                  sizes="44px"
                />
              </span>
              <span className="min-w-0 flex-1">
                <Link href={`/product/${product.slug}`} className="line-clamp-2 text-xs font-medium leading-snug hover:underline">
                  {product.name}
                </Link>
                <span className="block text-xs text-ivory-muted tabular-nums">{formatPKR(getPrice(product))}</span>
              </span>
              <button
                type="button"
                onClick={() => remove(product.id)}
                aria-label={`Remove ${product.name} from compare`}
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-pill text-ivory-muted transition-colors hover:bg-charcoal hover:text-ivory"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </li>
          ))}
          {Array.from({ length: Math.max(0, COMPARE_MAX - products.length) }, (_, i) => (
            <li
              key={`empty-${i}`}
              aria-hidden="true"
              className="hidden h-14 items-center justify-center rounded-card border border-dashed border-charcoal-line text-xs text-ivory-muted xl:flex xl:flex-1 xl:basis-0"
            >
              Add a product
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={clearAll}
          className={cn(
            "order-5 inline-flex min-h-tap items-center gap-1.5 text-sm font-medium text-ivory-muted underline decoration-ivory/30 underline-offset-4 hover:text-ivory lg:order-3 lg:inline-flex",
            !expanded && "max-lg:hidden",
          )}
        >
          <Trash2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          Clear All
        </button>

        {canCompare ? (
          <Link href="/compare/view" className="btn btn-on-dark order-3 shrink-0 px-5 lg:order-4">
            Compare ({count})
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        ) : (
          <span className="order-3 flex shrink-0 flex-col items-end lg:order-4">
            <span aria-disabled="true" className="btn btn-on-dark cursor-not-allowed px-5 opacity-50">
              Compare ({count})
            </span>
            <span className="mt-0.5 text-[11px] text-ivory-muted">Add 1 more to compare</span>
          </span>
        )}
      </div>
    </aside>
  );
}
