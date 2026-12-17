import { SORT_OPTIONS, type ProductQuery, type ProductSort } from "@/lib/api";

/**
 * Shop filters live in the URL so every filtered view can be shared, bookmarked and restored.
 *   ?q=keyboard&category=mice,keyboards&min=2000&max=20000&stock=in&sale=1
 *   &connectivity=Bluetooth&colour=Black&sort=price-asc&page=2
 * There is no brand filter: customers do not browse by brand (client request). Old `?brand=` links are ignored.
 * WordPress equivalent: WooCommerce shop URLs with filter block query args (see WORDPRESS-NOTES.md).
 */
export const PER_PAGE = 12;

export const ATTRIBUTE_PARAMS = [
  { param: "connectivity", slug: "pa_connectivity" },
  { param: "colour", slug: "pa_colour" },
] as const;
type AttributeParam = (typeof ATTRIBUTE_PARAMS)[number]["param"];

export type ShopFilters = {
  q: string;
  categories: string[];
  min: number | null;
  max: number | null;
  inStock: boolean;
  onSale: boolean;
  attributes: Record<AttributeParam, string[]>;
  sort: ProductSort;
  /** Current results page (numbered pagination, PER_PAGE products per page). */
  page: number;
};

/** What a page fixes for every query: a category page, the deals page. */
export type ShopScope = { category?: string; onSale?: boolean };

export const EMPTY_FILTERS: ShopFilters = {
  q: "",
  categories: [],
  min: null,
  max: null,
  inStock: false,
  onSale: false,
  attributes: { connectivity: [], colour: [] },
  sort: "featured",
  page: 1,
};

type RawParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";
const list = (value: string | string[] | undefined) =>
  first(value)
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
const int = (value: string | string[] | undefined) => {
  const n = Number.parseInt(first(value), 10);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

export function parseShopParams(params: RawParams | URLSearchParams): ShopFilters {
  const raw: RawParams = params instanceof URLSearchParams ? Object.fromEntries(params.entries()) : params;
  const sort = first(raw.sort);
  return {
    q: first(raw.q).slice(0, 80),
    categories: list(raw.category),
    min: int(raw.min),
    max: int(raw.max),
    inStock: first(raw.stock) === "in",
    onSale: first(raw.sale) === "1",
    attributes: { connectivity: list(raw.connectivity), colour: list(raw.colour) },
    sort: SORT_OPTIONS.some((o) => o.value === sort) ? (sort as ProductSort) : "featured",
    page: Math.min(Math.max(1, int(raw.page) ?? 1), 500),
  };
}

/** Only non-default values are written, so a clean shop URL stays `/shop`. */
export function serializeShopParams(filters: ShopFilters): string {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.categories.length) params.set("category", filters.categories.join(","));
  if (filters.min !== null) params.set("min", String(filters.min));
  if (filters.max !== null) params.set("max", String(filters.max));
  if (filters.inStock) params.set("stock", "in");
  if (filters.onSale) params.set("sale", "1");
  for (const { param } of ATTRIBUTE_PARAMS) {
    if (filters.attributes[param].length) params.set(param, filters.attributes[param].join(","));
  }
  if (filters.sort !== "featured") params.set("sort", filters.sort);
  if (filters.page > 1) params.set("page", String(filters.page));
  const query = params.toString();
  return query ? `?${query}` : "";
}

/** The api.ts query for the products on the current page (the API clamps a page past the end to the last one). */
export function toProductQuery(filters: ShopFilters, scope: ShopScope): ProductQuery {
  const attributes: Record<string, string[]> = {};
  for (const { param, slug } of ATTRIBUTE_PARAMS) {
    if (filters.attributes[param].length) attributes[slug] = filters.attributes[param];
  }
  return {
    search: filters.q.trim() || undefined,
    category: scope.category ?? (filters.categories.length ? filters.categories : undefined),
    minPrice: filters.min ?? undefined,
    maxPrice: filters.max ?? undefined,
    inStock: filters.inStock || undefined,
    onSale: scope.onSale || filters.onSale || undefined,
    attributes,
    sort: filters.sort,
    page: filters.page,
    perPage: PER_PAGE,
  };
}

/** Number of active filters (search and sort excluded), for the mobile "Filters (3)" button. */
export function countActiveFilters(filters: ShopFilters): number {
  return (
    filters.categories.length +
    (filters.min !== null || filters.max !== null ? 1 : 0) +
    (filters.inStock ? 1 : 0) +
    (filters.onSale ? 1 : 0) +
    ATTRIBUTE_PARAMS.reduce((sum, { param }) => sum + filters.attributes[param].length, 0)
  );
}

/** Clears filters but keeps the sort order. */
export function clearedFilters(filters: ShopFilters): ShopFilters {
  return { ...EMPTY_FILTERS, sort: filters.sort };
}
