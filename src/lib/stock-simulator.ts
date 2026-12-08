/**
 * Demo-only stock overrides, set from the ?debugStock=1 panel and stored in localStorage.
 * src/lib/api.ts applies them in the browser so cart/checkout re-checks can be demonstrated.
 * Not part of the WordPress port: WooCommerce stock is edited in the product's Inventory tab.
 */
const KEY = "lzzy-stock-sim";
export const STOCK_SIM_EVENT = "lzzy-stock-sim-change";

export type StockOverrides = Record<number, number>;

export function getStockOverrides(): StockOverrides {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as StockOverrides) : {};
  } catch {
    return {};
  }
}

function save(overrides: StockOverrides) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(overrides));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(STOCK_SIM_EVENT));
}

export function setStockOverride(productId: number, quantity: number) {
  save({ ...getStockOverrides(), [productId]: Math.max(0, Math.floor(quantity)) });
}

export function clearStockOverride(productId: number) {
  const next = { ...getStockOverrides() };
  delete next[productId];
  save(next);
}

export function clearStockOverrides() {
  save({});
}
