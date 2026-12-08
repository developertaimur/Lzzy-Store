import type { WooProduct } from "@/types/woo";

export type StoryPanel = { title: string; body: string };
export type Highlight = { label: string; value: number; suffix?: string };

const meta = (product: WooProduct, key: string) => product.meta_data.find((m) => m.key === key)?.value;

function parseJson<T>(raw: string | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Story panels for the pinned section (WooCommerce: ACF repeater or JSON meta `story`). */
export const getStory = (product: WooProduct) => parseJson<StoryPanel[]>(meta(product, "story"), []);

/** 2–3 headline numbers for the spec reveal (meta `highlights`). */
export const getHighlights = (product: WooProduct) => parseJson<Highlight[]>(meta(product, "highlights"), []);

export const getWarranty = (product: WooProduct) => meta(product, "warranty") ?? "1 Year Local Warranty";

export const stripHtml = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

/** Specification rows: global attributes first, then the product's own rows (Woo "custom product attributes"). */
export function getSpecRows(product: WooProduct): [string, string][] {
  return product.attributes.filter((a) => a.visible).map((a) => [a.name, a.options.join(", ")]);
}
