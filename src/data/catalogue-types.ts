/**
 * Authoring format for the demo catalogue. `src/data/catalogue.ts` turns these seeds into
 * WooProduct / WooReview objects (the shapes the WooCommerce REST API returns).
 */

export const CATEGORY_SLUGS = [
  "keyboards",
  "mice",
  "headsets",
  "monitors",
  "webcams",
  "mousepads",
  "microphones",
  "controllers",
  "accessories",
  // PC components: top-level categories of their own, not children of a "PC Components" parent (client request).
  "processors-cpu",
  "motherboards",
  "graphics-cards-gpu",
  "ram-memory",
  "storage-ssd-hdd",
  "power-supplies-psu",
  "pc-cases",
  "cpu-coolers",
  "case-fans",
  // Revision 3 (client's "Category Additions"): also top level. Earbuds & earphones and smart watches & bands are
  // one category each, never split.
  "ps5",
  "steering-wheels",
  "speakers",
  "power-banks",
  "chargers",
  "earbuds-earphones",
  "smart-watches-smart-bands",
  "wifi-routers",
] as const;
export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export const BRAND_SLUGS = [
  "keychron",
  "redragon",
  "logitech",
  "royal-kludge",
  "fantech",
  "razer",
  "hyperx",
  "steelseries",
  "msi",
  "samsung",
  "dell",
  "xiaomi",
  "a4tech",
  "lzzy-tech",
  "fifine",
  "ugreen",
  "north-bayou",
  "microsoft",
  "cooler-master",
] as const;
export type BrandSlug = (typeof BRAND_SLUGS)[number];

/** Global attribute "Connectivity" (pa_connectivity): used as a shop filter. */
export const CONNECTIVITY = ["Wired", "2.4 GHz wireless", "Bluetooth"] as const;
export type Connectivity = (typeof CONNECTIVITY)[number];

/** Global attribute "Colour" (pa_colour): used as a shop filter. */
export const COLOURS = ["Black", "White", "Grey", "Olive"] as const;
export type Colour = (typeof COLOURS)[number];

export type ProductSeed = {
  /** 101–130 (row number + 100). */
  id: number;
  name: string;
  slug: string;
  sku: string;
  brand: BrandSlug;
  category: CategorySlug;
  /** PKR, whole rupees. */
  regular: number;
  /** PKR sale price, or null when not on sale. */
  sale: number | null;
  stock: number;
  featured: boolean;
  /** Lowercase tag names, e.g. ["wireless", "mechanical"]. */
  tags: string[];
  /** HTML: a single <p>, one or two sentences. */
  shortDescription: string;
  /** HTML: 2–3 <p> paragraphs and optionally one <ul> of 3–5 <li>. */
  description: string;
  /** Empty array for products with no connection (e.g. mousepads, monitor arm). */
  connectivity: Connectivity[];
  colour: Colour;
  /** 6–10 [name, value] rows. Always include "Warranty" and "In the box". */
  specs: [string, string][];
  /** 2–3 headline numbers that count up on the product page, e.g. { label: "Max DPI", value: 25600 }. */
  highlights: { label: string; value: number; suffix?: string }[];
  /** 3–4 short story panels for the pinned product-page section. */
  story: { title: string; body: string }[];
  /** ISO date in 2026, e.g. "2026-03-14T10:00:00". Later = newer. */
  dateCreated: string;
};

export type ReviewSeed = {
  productId: number;
  reviewer: string;
  /** 3, 4 or 5. */
  rating: number;
  review: string;
  /** ISO date in 2026, after the product's dateCreated. */
  date: string;
  verified: boolean;
};
