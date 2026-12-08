/**
 * Mirrors the WooCommerce REST API v3 objects (only the fields the storefront uses),
 * so switching src/lib/api.ts to `/wp-json/wc/v3` or `/wp-json/wc/store/v1` needs no reshaping.
 */
export type WooImage = { id: number; src: string; alt: string };
export type WooTerm = { id: number; name: string; slug: string };
export type WooAttribute = { id: number; name: string; slug: string; options: string[]; visible: boolean };
export type WooProduct = {
  id: number;
  name: string;
  slug: string;
  sku: string;
  type: "simple" | "variable";
  status: "publish";
  featured: boolean;
  short_description: string; // HTML
  description: string; // HTML
  regular_price: string; // Woo stores prices as strings, e.g. "24900"
  sale_price: string; // "" when not on sale
  date_on_sale_to: string | null;
  manage_stock: true;
  stock_quantity: number;
  stock_status: "instock" | "outofstock" | "onbackorder";
  low_stock_amount: number; // default 5
  categories: WooTerm[];
  tags: WooTerm[];
  brands: WooTerm[]; // WooCommerce Brands (core since Woo 9.6)
  attributes: WooAttribute[];
  images: WooImage[]; // [0] = main, [1] = hover/second image
  average_rating: string;
  rating_count: number;
  related_ids: number[];
  meta_data: { key: string; value: string }[]; // e.g. warranty, "story" blocks
  date_created: string;
};
export type WooCategory = WooTerm & { description: string; image: WooImage | null; count: number; parent: number };
export type WooReview = {
  id: number;
  product_id: number;
  reviewer: string;
  rating: number;
  review: string;
  date_created: string;
  verified: boolean;
};

/** WooCommerce Brands term (`/wc/v3/products/brands`). */
export type WooBrand = WooTerm & { description: string; count: number };
