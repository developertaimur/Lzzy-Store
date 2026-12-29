"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useState } from "react";
import { ChevronDown, FlaskConical, RotateCcw, X } from "lucide-react";
import type { WooProduct } from "@/types/woo";
import { getProducts } from "@/lib/api";
import { cn } from "@/lib/cn";
import { clearStockOverrides, getStockOverrides, setStockOverride, STOCK_SIM_EVENT } from "@/lib/stock-simulator";
import { useCartStore } from "@/store/cart-store";

const FLAG = "lzzy-debug-stock";

/**
 * Demo-only panel, shown after visiting any page with `?debugStock=1` (hide with `?debugStock=0` or ×).
 * Lets the presenter change stock to show the cart and checkout re-checks. Not part of the WordPress port.
 */
export function StockSimulatorPanel() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(true);
  const [products, setProducts] = useState<WooProduct[]>([]);
  const [overrides, setOverrides] = useState<Record<number, number>>({});
  const [selected, setSelected] = useState<number | "">("");
  const [amount, setAmount] = useState("0");
  const items = useCartStore((s) => s.items);
  const id = useId();

  useEffect(() => {
    const flag = new URLSearchParams(window.location.search).get("debugStock");
    if (flag === "1") window.sessionStorage.setItem(FLAG, "1");
    if (flag === "0") window.sessionStorage.removeItem(FLAG);
    setEnabled(window.sessionStorage.getItem(FLAG) === "1");
  }, [pathname]);

  const load = useCallback(async () => {
    const page = await getProducts({ perPage: 100, sort: "newest", includeOutOfStock: true });
    setProducts([...page.items].sort((a, b) => a.name.localeCompare(b.name)));
    setOverrides(getStockOverrides());
  }, []);

  useEffect(() => {
    if (!enabled) return;
    void load();
    window.addEventListener(STOCK_SIM_EVENT, load);
    return () => window.removeEventListener(STOCK_SIM_EVENT, load);
  }, [enabled, load]);

  if (!enabled) return null;

  const cartProducts = items
    .map((item) => ({ item, product: products.find((p) => p.id === item.productId) }))
    .filter((x): x is { item: (typeof items)[number]; product: WooProduct } => Boolean(x.product));

  const turnOff = () => {
    window.sessionStorage.removeItem(FLAG);
    setEnabled(false);
  };

  return (
    <section
      aria-label="Stock simulator (demo)"
      className="fixed bottom-4 left-4 z-50 w-[min(calc(100vw-2rem),360px)] rounded-card border border-line bg-bg text-sm shadow-drawer"
    >
      <div className="flex items-center gap-2 border-b border-line py-1 pl-4 pr-1">
        <FlaskConical aria-hidden="true" className="h-4 w-4 text-link" strokeWidth={1.75} />
        <p className="flex-1 font-display font-bold">Stock simulator</p>
        <span className="rounded-pill bg-surface-2 px-2 py-0.5 text-xs text-ink">demo</span>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`${id}-body`}
          aria-label={open ? "Collapse stock simulator" : "Expand stock simulator"}
        >
          <ChevronDown aria-hidden="true" className={cn("h-4 w-4 transition-transform", !open && "rotate-180")} />
        </button>
        <button type="button" className="icon-btn" onClick={turnOff} aria-label="Hide stock simulator">
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
      <div id={`${id}-body`} hidden={!open} className="max-h-[60dvh] overflow-y-auto p-4">
        <p className="text-xs text-muted">
          Change stock, then open the cart (re-checks on open and every 60 s) or press Place order at checkout.
        </p>

        <p className="mt-4 text-xs font-bold uppercase tracking-eyebrow text-muted">In your cart</p>
        {cartProducts.length === 0 ? (
          <p className="mt-1 text-muted">Cart is empty. Add a product first.</p>
        ) : (
          <ul className="mt-1 divide-y divide-line">
            {cartProducts.map(({ item, product }) => (
              <li key={product.id} className="flex items-center gap-2 py-2">
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{product.name}</span>
                  <span className="text-xs text-muted tabular-nums">
                    In cart {item.quantity} · stock {product.stock_quantity}
                    {overrides[product.id] !== undefined && " (simulated)"}
                  </span>
                </span>
                <button
                  type="button"
                  className="min-h-9 rounded-pill border border-line px-2.5 text-xs hover:border-ink"
                  onClick={() => setStockOverride(product.id, Math.max(0, item.quantity - 1))}
                >
                  {item.quantity - 1 <= 0 ? "Sell out" : `Leave ${item.quantity - 1}`}
                </button>
                <button
                  type="button"
                  className="min-h-9 rounded-pill border border-line px-2.5 text-xs hover:border-ink"
                  onClick={() => setStockOverride(product.id, 0)}
                >
                  0
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-4 text-xs font-bold uppercase tracking-eyebrow text-muted">Any product</p>
        <div className="mt-1 flex gap-2">
          <label htmlFor={`${id}-product`} className="sr-only">
            Product
          </label>
          <select
            id={`${id}-product`}
            value={selected}
            onChange={(e) => setSelected(e.target.value ? Number(e.target.value) : "")}
            className="h-10 min-w-0 flex-1 rounded-card border border-line bg-bg px-2 text-sm"
          >
            <option value="">Choose a product…</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.stock_quantity})
              </option>
            ))}
          </select>
          <label htmlFor={`${id}-amount`} className="sr-only">
            New stock
          </label>
          <input
            id={`${id}-amount`}
            inputMode="numeric"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^\d]/g, ""))}
            className="h-10 w-14 rounded-card border border-line bg-bg px-2 text-center tabular-nums"
          />
          <button
            type="button"
            disabled={selected === ""}
            onClick={() => selected !== "" && setStockOverride(selected, Number(amount || 0))}
            className="btn btn-primary h-10 min-h-0 px-3"
          >
            Set
          </button>
        </div>

        <button
          type="button"
          onClick={() => clearStockOverrides()}
          className="mt-4 inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-link link-underline"
        >
          <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
          Reset all stock ({Object.keys(overrides).length} simulated)
        </button>
      </div>
    </section>
  );
}
