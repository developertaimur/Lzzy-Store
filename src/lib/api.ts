/**
 * The ONLY place pages and components read store data from.
 *
 * Today every function reads the local demo catalogue (loaded lazily, like a network call).
 * To go headless, replace the bodies with `fetch` calls to the WooCommerce Store API
 * (`/wp-json/wc/store/v1/products`, `/products/collection-data`, `/cart`, `/checkout`) or REST API v3
 * (`/wp-json/wc/v3/products`, `/products/reviews`, `/products/brands`). Signatures stay the same,
 * so no page changes. Query names mirror WooCommerce parameters (category, brand, search, min_price,
 * max_price, stock_status, on_sale, attributes, orderby, page, per_page, include).
 */
import type { WooCategory, WooProduct, WooReview } from "@/types/woo";
import { PAYMENT } from "@/config/site";
import { discountPercent, getPrice, isOnSale } from "./price";
import { getStockOverrides } from "./stock-simulator";

const loadCatalogue = () => import("@/data/catalogue");

/* -------------------------------------------------------------------------- */
/* Types                                                                       */
/* -------------------------------------------------------------------------- */

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
  { value: "discount", label: "Biggest discount" },
] as const;
export type ProductSort = (typeof SORT_OPTIONS)[number]["value"];

export type ProductQuery = {
  /** Category slug(s). */
  category?: string | string[];
  /** Brand slug(s). */
  brand?: string | string[];
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  onSale?: boolean;
  /** Attribute filters keyed by attribute slug, e.g. { pa_connectivity: ["Bluetooth"] }. Options OR, attributes AND. */
  attributes?: Record<string, string[]>;
  /** Only these product ids (WooCommerce `include`). */
  include?: number[];
  /**
   * Also return sold-out products. Listings never do (see isListed); only tools that need the whole catalogue
   * (sitemap, demo stock panel) pass this.
   */
  includeOutOfStock?: boolean;
  sort?: ProductSort;
  page?: number;
  perPage?: number;
};

export type ProductPage = {
  items: WooProduct[];
  total: number;
  totalPages: number;
  page: number;
  perPage: number;
};

export type FacetOption = { value: string; label: string; count: number };
export type CollectionData = {
  categories: FacetOption[];
  attributes: { slug: string; name: string; options: FacetOption[] }[];
  price: { min: number; max: number };
  /** Products on sale in this scope. 0 hides the "On sale" filter and the "Biggest discount" sort. */
  onSale: number;
};

export type StockInfo = Pick<WooProduct, "id" | "stock_quantity" | "stock_status">;

export type OrderCustomer = {
  fullName: string;
  phone: string;
  email?: string;
  city: string;
  /** WooCommerce `billing_state` / `shipping_state`. Optional only because orders saved before it existed lack it. */
  province?: string;
  address: string;
  landmark?: string;
  notes?: string;
};
export type OrderPayload = { customer: OrderCustomer; lines: { productId: number; quantity: number }[] };
export type OrderLine = {
  productId: number;
  name: string;
  slug: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};
export type Order = {
  number: string;
  createdAt: string;
  customer: OrderCustomer;
  lines: OrderLine[];
  subtotal: number;
  /** Products only. Shipping is confirmed with the customer before dispatch (see /shipping). */
  total: number;
  /** WooCommerce Direct bank transfer gateway. */
  paymentMethod: typeof PAYMENT.method;
  paymentMethodTitle: string;
  /** Like WooCommerce BACS orders: on hold until the receipt is verified. */
  status: "on-hold";
};

/* -------------------------------------------------------------------------- */
/* Helpers                                                                     */
/* -------------------------------------------------------------------------- */

const toArray = (value: string | string[] | undefined) =>
  value === undefined ? [] : (Array.isArray(value) ? value : [value]).filter(Boolean);

/** In the browser, apply demo stock-simulator overrides (?debugStock=1). */
function withLiveStock(product: WooProduct): WooProduct {
  const overrides = getStockOverrides();
  const qty = overrides[product.id];
  if (qty === undefined) return product;
  return { ...product, stock_quantity: qty, stock_status: qty > 0 ? "instock" : "outofstock" };
}

function matchesSearch(product: WooProduct, search: string): boolean {
  const haystack = [
    product.name,
    product.sku,
    ...product.brands.map((b) => b.name),
    ...product.categories.map((c) => c.name),
    ...product.tags.map((t) => t.name),
  ]
    .join(" ")
    .toLowerCase();
  return search
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

function compare(sort: ProductSort) {
  return (a: WooProduct, b: WooProduct): number => {
    switch (sort) {
      case "newest":
        return b.date_created.localeCompare(a.date_created);
      case "price-asc":
        return getPrice(a) - getPrice(b);
      case "price-desc":
        return getPrice(b) - getPrice(a);
      case "rating":
        return Number(b.average_rating) - Number(a.average_rating) || b.rating_count - a.rating_count;
      case "discount":
        return discountPercent(b) - discountPercent(a);
      case "featured":
      default:
        return Number(b.featured) - Number(a.featured) || b.rating_count - a.rating_count || a.id - b.id;
    }
  };
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/* -------------------------------------------------------------------------- */
/* Products                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Catalogue visibility (client card rules, R5: "the store must not list unavailable products"). Sold-out products
 * are left out of every listing and count: shop, category and deals pages, homepage rails, related products, search,
 * the compare picker and category counts. Their product page, and the cart, wishlist and compare lists that load
 * them by id, still work. WooCommerce: Settings → Products → Inventory → "Hide out of stock items from the catalog".
 */
export function isListed(product: Pick<WooProduct, "stock_quantity" | "stock_status">): boolean {
  return product.stock_quantity > 0 && product.stock_status !== "outofstock";
}

function filterProducts(products: WooProduct[], query: ProductQuery): WooProduct[] {
  const categories = toArray(query.category);
  const brandSlugs = toArray(query.brand);
  return products.map(withLiveStock).filter((p) => {
    if (!query.includeOutOfStock && !isListed(p)) return false;
    if (query.include && !query.include.includes(p.id)) return false;
    if (categories.length && !p.categories.some((c) => categories.includes(c.slug))) return false;
    if (brandSlugs.length && !p.brands.some((b) => brandSlugs.includes(b.slug))) return false;
    if (query.search && !matchesSearch(p, query.search)) return false;
    const price = getPrice(p);
    if (query.minPrice !== undefined && price < query.minPrice) return false;
    if (query.maxPrice !== undefined && price > query.maxPrice) return false;
    if (query.inStock && (p.stock_quantity <= 0 || p.stock_status === "outofstock")) return false;
    if (query.onSale && discountPercent(p) === 0) return false;
    if (query.attributes) {
      for (const [slug, wanted] of Object.entries(query.attributes)) {
        if (!wanted.length) continue;
        const attribute = p.attributes.find((a) => a.slug === slug);
        if (!attribute || !attribute.options.some((o) => wanted.includes(o))) return false;
      }
    }
    return true;
  });
}

export async function getProducts(query: ProductQuery = {}): Promise<ProductPage> {
  const { products } = await loadCatalogue();
  const perPage = Math.max(1, query.perPage ?? 12);
  const filtered = filterProducts(products, query);

  filtered.sort(compare(query.sort ?? "featured"));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const page = Math.min(Math.max(1, query.page ?? 1), totalPages);
  return { items: filtered.slice((page - 1) * perPage, page * perPage), total, totalPages, page, perPage };
}

export async function getProduct(slug: string): Promise<WooProduct | null> {
  const { products } = await loadCatalogue();
  const product = products.find((p) => p.slug === slug);
  return product ? withLiveStock(product) : null;
}

export async function getProductsByIds(ids: number[]): Promise<WooProduct[]> {
  const { products } = await loadCatalogue();
  return ids
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is WooProduct => Boolean(p))
    .map(withLiveStock);
}

/** All slugs, for static generation. */
export async function getProductSlugs(): Promise<string[]> {
  const { products } = await loadCatalogue();
  return products.map((p) => p.slug);
}

export async function getRelated(product: WooProduct, limit = 4): Promise<WooProduct[]> {
  return (await getProductsByIds(product.related_ids)).filter(isListed).slice(0, limit);
}

/** On-sale products, biggest discount first. */
export async function getDeals(): Promise<WooProduct[]> {
  return (await getProducts({ onSale: true, sort: "discount", perPage: 100 })).items;
}

/**
 * The "Deal of the week": the on-sale product with a scheduled sale end date
 * (WooCommerce: General tab → Sale price → Schedule).
 */
export async function getDealOfTheWeek(): Promise<WooProduct | null> {
  const { products } = await loadCatalogue();
  const deal = products.find((p) => p.date_on_sale_to && discountPercent(p) > 0);
  return deal ? withLiveStock(deal) : null;
}

/**
 * Filter options with counts and the price range for a scope (Store API: /products/collection-data,
 * which accepts the same query parameters as /products). Pass the page scope, e.g. { category: "mice" }.
 * `allCategories` (the full shop): every category is a filter option, empty ones included and listed after the
 * ones with products, so new categories can be found before their first product (client request). Store API:
 * merge `GET /products/categories?hide_empty=false` into the counts.
 */
export async function getCollectionData(
  scope: ProductQuery = {},
  { allCategories = false }: { allCategories?: boolean } = {},
): Promise<CollectionData> {
  const { products, categories, PA_CONNECTIVITY, PA_COLOUR } = await loadCatalogue();
  const inScope = filterProducts(products, scope);
  const prices = inScope.length ? inScope.map(getPrice) : [0];
  const countBy = (pick: (p: WooProduct) => string[]) => {
    const counts = new Map<string, number>();
    for (const p of inScope) for (const value of pick(p)) counts.set(value, (counts.get(value) ?? 0) + 1);
    return counts;
  };
  const categoryCounts = countBy((p) => p.categories.map((c) => c.slug));
  const attributeFacet = (attr: { slug: string; name: string }) => {
    const counts = countBy((p) => p.attributes.find((a) => a.slug === attr.slug)?.options ?? []);
    return {
      slug: attr.slug,
      name: attr.name,
      options: [...counts.entries()].map(([value, count]) => ({ value, label: value, count })),
    };
  };
  return {
    categories: categories
      .map((c) => ({ value: c.slug, label: c.name, count: categoryCounts.get(c.slug) ?? 0 }))
      .filter((o) => allCategories || o.count > 0)
      // Stable sort: categories with products first, each group in the store's own order.
      .sort((a, b) => Number(b.count > 0) - Number(a.count > 0)),
    attributes: [attributeFacet(PA_CONNECTIVITY), attributeFacet(PA_COLOUR)].filter((a) => a.options.length > 0),
    price: { min: Math.floor(Math.min(...prices) / 500) * 500, max: Math.ceil(Math.max(...prices) / 500) * 500 },
    // Store API: collection-data has no on-sale count; read X-WP-Total from `GET /products?on_sale=true&per_page=1`.
    onSale: inScope.filter(isOnSale).length,
  };
}

/* -------------------------------------------------------------------------- */
/* Categories, brands, reviews                                                 */
/* -------------------------------------------------------------------------- */

export async function getCategories(): Promise<WooCategory[]> {
  return (await loadCatalogue()).categories;
}

export async function getCategory(slug: string): Promise<WooCategory | null> {
  return (await loadCatalogue()).categories.find((c) => c.slug === slug) ?? null;
}

/*
 * Brands stay in the product data only (product JSON-LD, search, the brand name above a product title as plain text).
 * Customers cannot browse by brand: no brand pages, filter, home strip or brand count (client request), so there is
 * no getBrands().
 */

/** Newest first. */
export async function getReviews(productId?: number): Promise<WooReview[]> {
  const { reviews } = await loadCatalogue();
  return reviews
    .filter((r) => productId === undefined || r.product_id === productId)
    .sort((a, b) => b.date_created.localeCompare(a.date_created));
}

/* -------------------------------------------------------------------------- */
/* Stock and orders                                                            */
/* -------------------------------------------------------------------------- */

/** Fresh stock for the given products (simulates a 300ms network round trip). */
export async function getStock(ids: number[]): Promise<StockInfo[]> {
  await delay(300);
  const items = await getProductsByIds(ids);
  return items.map(({ id, stock_quantity, stock_status }) => ({ id, stock_quantity, stock_status }));
}

const ORDER_KEY = "lzzy-last-order";

/**
 * Places a bank transfer order (no Cash on Delivery). Prices are always recalculated from the catalogue, never
 * taken from the client. The demo stores the order in sessionStorage for /order-success.
 * WooCommerce: Store API `POST /wp-json/wc/store/v1/checkout` with `payment_method: "bacs"`; the order is created
 * "on-hold" until the team verifies the receipt sent on WhatsApp.
 */
export async function createOrder(payload: OrderPayload): Promise<Order> {
  await delay(500);
  const products = await getProductsByIds(payload.lines.map((l) => l.productId));
  const lines: OrderLine[] = payload.lines.flatMap((line) => {
    const product = products.find((p) => p.id === line.productId);
    if (!product || line.quantity <= 0) return [];
    const unitPrice = getPrice(product);
    return [{ productId: product.id, name: product.name, slug: product.slug, unitPrice, quantity: line.quantity, lineTotal: unitPrice * line.quantity }];
  });
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const order: Order = {
    number: `LZ-${String(Math.floor(100000 + Math.random() * 900000))}`,
    createdAt: new Date().toISOString(),
    customer: payload.customer,
    lines,
    subtotal,
    total: subtotal,
    paymentMethod: PAYMENT.method,
    paymentMethodTitle: PAYMENT.title,
    status: "on-hold",
  };
  try {
    window.sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch {
    /* storage unavailable: success page shows a generic confirmation */
  }
  return order;
}

/** The order just placed in this browser tab (order-success page). */
export function getLastOrder(): Order | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(ORDER_KEY);
    return raw ? (JSON.parse(raw) as Order) : null;
  } catch {
    return null;
  }
}
