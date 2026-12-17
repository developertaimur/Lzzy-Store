import type { WooProduct } from "@/types/woo";
import { COMPARE_CATEGORIES, NOT_SPECIFIED, type CompareCategory, type CompareRow } from "@/config/compare";
import { getPrice } from "./price";

/** The compare settings for a category slug, or undefined when that category cannot be compared. */
export const compareCategory = (slug?: string | null): CompareCategory | undefined =>
  slug ? COMPARE_CATEGORIES.find((c) => c.slug === slug) : undefined;

export const isComparableCategory = (slug?: string | null) => compareCategory(slug) !== undefined;

const norm = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");

/** The product's value for a spec row (attribute name = label or an alias), or "Not specified". */
export function specValue(product: WooProduct, row: CompareRow): string {
  const names = [row.label, ...(row.keys ?? [])].map(norm);
  for (const name of names) {
    const attribute = product.attributes.find((a) => norm(a.name) === name);
    const value = attribute?.options.filter(Boolean).join(", ");
    if (value) return value;
  }
  return NOT_SPECIFIED;
}

export type SpecTableRow = { label: string; values: string[]; differs: boolean };

/** Spec rows for the category, with each product's value and whether the values differ. */
export function specTable(products: WooProduct[], categorySlug: string): SpecTableRow[] {
  const rows = compareCategory(categorySlug)?.rows ?? [];
  return rows.map((row) => {
    const values = products.map((p) => specValue(p, row));
    return { label: row.label, values, differs: new Set(values.map(norm)).size > 1 };
  });
}

/**
 * Ids of the product(s) with the lowest CURRENT selling price (sale price when on sale, never the crossed-out
 * original). Empty when fewer than two products or when every price is the same (nothing to highlight).
 */
export function lowestPriceIds(products: WooProduct[]): Set<number> {
  if (products.length < 2) return new Set();
  const prices = products.map(getPrice);
  const min = Math.min(...prices);
  if (prices.every((p) => p === min)) return new Set();
  return new Set(products.filter((p) => getPrice(p) === min).map((p) => p.id));
}
