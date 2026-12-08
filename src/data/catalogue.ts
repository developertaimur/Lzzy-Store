/**
 * Demo catalogue in WooCommerce REST API shapes. All demo data; no brand partnership implied.
 * Product copy lives in ./catalogue-content.ts; this file builds the Woo objects from it
 * (computed fields such as ratings, related products and term counts are derived, as WooCommerce does).
 */
import type { WooAttribute, WooBrand, WooCategory, WooProduct, WooReview, WooTerm } from "@/types/woo";
import { PRODUCT_SEEDS, REVIEW_SEEDS } from "./catalogue-content";
import type { BrandSlug, CategorySlug, ProductSeed } from "./catalogue-types";

type CategoryDef = { slug: CategorySlug; name: string; description: string };

const CATEGORY_DEFS: CategoryDef[] = [
  { slug: "keyboards", name: "Keyboards", description: "Mechanical and low-profile keyboards for typing all day and playing all night." },
  { slug: "mice", name: "Mice", description: "Precise wired and wireless mice, from ultralight esports shapes to all-day ergonomic designs." },
  { slug: "headsets", name: "Headsets", description: "Comfortable headsets with clear microphones for calls, classes and long gaming sessions." },
  { slug: "monitors", name: "Monitors", description: "Sharp, fast displays for work and play, from 24-inch 170Hz panels to 34-inch ultrawides." },
  { slug: "webcams", name: "Webcams", description: "Full HD webcams that make you look clear on every meeting, class and stream." },
  { slug: "mousepads", name: "Mousepads", description: "Cloth mousepads and felt desk mats that give your mouse a smooth glide and your desk a calm base." },
  { slug: "microphones", name: "Microphones", description: "USB microphones for streaming, podcasts and clearer voice on calls." },
  { slug: "controllers", name: "Controllers", description: "Wireless controllers for PC, laptop and console gaming." },
  { slug: "accessories", name: "Accessories", description: "Hubs, monitor arms and coolers that make a setup tidier and more comfortable." },
];

const BRAND_DEFS: Record<BrandSlug, { name: string; description: string }> = {
  keychron: { name: "Keychron", description: "Wireless mechanical keyboards with Mac and Windows layouts and hot-swappable switches." },
  redragon: { name: "Redragon", description: "Dependable, budget-friendly gaming keyboards and mice." },
  logitech: { name: "Logitech", description: "Mice, keyboards and webcams trusted in offices and on esports stages." },
  "royal-kludge": { name: "Royal Kludge", description: "Tri-mode mechanical keyboards with a lot of value for the price." },
  fantech: { name: "Fantech", description: "Affordable gaming peripherals with a clean, modern design." },
  razer: { name: "Razer", description: "Performance gaming mice, headsets and mousepads." },
  hyperx: { name: "HyperX", description: "Comfort-first gaming headsets and streaming microphones." },
  steelseries: { name: "SteelSeries", description: "Esports-grade headsets and the classic QcK cloth mousepads." },
  msi: { name: "MSI", description: "Fast gaming monitors built for high refresh rates." },
  samsung: { name: "Samsung", description: "Curved and high-resolution monitors with deep contrast." },
  dell: { name: "Dell", description: "Reliable office and home monitors with excellent colour out of the box." },
  xiaomi: { name: "Xiaomi", description: "Large ultrawide monitors with strong value." },
  a4tech: { name: "A4Tech", description: "Practical everyday webcams, keyboards and mice." },
  "lzzy-tech": { name: "Lzzy Tech", description: "Our own desk essentials, made for calm, tidy setups." },
  fifine: { name: "Fifine", description: "Simple plug-and-play USB microphones for creators." },
  ugreen: { name: "Ugreen", description: "USB-C hubs, chargers and cables that just work." },
  "north-bayou": { name: "North Bayou", description: "Sturdy gas-spring monitor arms and mounts." },
  microsoft: { name: "Microsoft", description: "The Xbox Wireless Controller, the standard for PC and console gaming." },
  "cooler-master": { name: "Cooler Master", description: "Cooling for PCs and laptops, from fans to cooling pads." },
};

/** Category and brand ids follow WooCommerce term ids; values are arbitrary but stable. */
const CATEGORY_ID_BASE = 11;
const BRAND_ID_BASE = 31;
const TAG_ID_BASE = 61;

export const PA_CONNECTIVITY = { id: 1, name: "Connectivity", slug: "pa_connectivity" } as const;
export const PA_COLOUR = { id: 2, name: "Colour", slug: "pa_colour" } as const;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function categoryTerm(slug: CategorySlug): WooTerm {
  const index = CATEGORY_DEFS.findIndex((c) => c.slug === slug);
  return { id: CATEGORY_ID_BASE + index, name: CATEGORY_DEFS[index].name, slug };
}

const BRAND_SLUG_LIST = Object.keys(BRAND_DEFS) as BrandSlug[];
function brandTerm(slug: BrandSlug): WooTerm {
  return { id: BRAND_ID_BASE + BRAND_SLUG_LIST.indexOf(slug), name: BRAND_DEFS[slug].name, slug };
}

const TAG_NAMES = [...new Set(PRODUCT_SEEDS.flatMap((p) => p.tags))].sort();
function tagTerm(name: string): WooTerm {
  return { id: TAG_ID_BASE + TAG_NAMES.indexOf(name), name, slug: slugify(name) };
}

/** Rolling end-of-week deadline (Sunday 23:59, Pakistan time) for the "deal of the week". */
function endOfWeekPKT(from = new Date()): string {
  const pkt = new Date(from.getTime() + 5 * 3600_000);
  const daysToSunday = (7 - pkt.getUTCDay()) % 7;
  const end = Date.UTC(pkt.getUTCFullYear(), pkt.getUTCMonth(), pkt.getUTCDate() + daysToSunday, 23, 59, 59);
  return new Date(end - 5 * 3600_000).toISOString();
}

/** The product featured in the "Deal of the week" banners. */
export const DEAL_OF_THE_WEEK_SLUG = "samsung-odyssey-g5-27";

function buildAttributes(seed: ProductSeed): WooAttribute[] {
  const attributes: WooAttribute[] = [];
  if (seed.connectivity.length) {
    attributes.push({ ...PA_CONNECTIVITY, options: [...seed.connectivity], visible: true });
  }
  attributes.push({ ...PA_COLOUR, options: [seed.colour], visible: true });
  // Product-level (local) attributes have id 0 in WooCommerce.
  for (const [name, value] of seed.specs) {
    if (name === "Connectivity" || name === "Colour") continue;
    attributes.push({ id: 0, name, slug: slugify(name), options: [value], visible: true });
  }
  return attributes;
}

function ratingFor(productId: number): { average: string; count: number } {
  const list = REVIEW_SEEDS.filter((r) => r.productId === productId);
  if (list.length === 0) return { average: "0.00", count: 0 };
  const avg = list.reduce((sum, r) => sum + r.rating, 0) / list.length;
  return { average: avg.toFixed(2), count: list.length };
}

function relatedIds(seed: ProductSeed): number[] {
  const sameCategory = PRODUCT_SEEDS.filter((p) => p.category === seed.category && p.id !== seed.id);
  const sameBrand = PRODUCT_SEEDS.filter(
    (p) => p.brand === seed.brand && p.id !== seed.id && p.category !== seed.category,
  );
  return [...sameCategory, ...sameBrand].slice(0, 4).map((p) => p.id);
}

function buildProduct(seed: ProductSeed): WooProduct {
  const rating = ratingFor(seed.id);
  const warranty = seed.specs.find(([name]) => name === "Warranty")?.[1] ?? "1 Year Local Warranty";
  return {
    id: seed.id,
    name: seed.name,
    slug: seed.slug,
    sku: seed.sku,
    type: "simple",
    status: "publish",
    featured: seed.featured,
    short_description: seed.shortDescription,
    description: seed.description,
    regular_price: String(seed.regular),
    sale_price: seed.sale === null ? "" : String(seed.sale),
    date_on_sale_to: seed.slug === DEAL_OF_THE_WEEK_SLUG && seed.sale !== null ? endOfWeekPKT() : null,
    manage_stock: true,
    stock_quantity: seed.stock,
    stock_status: seed.stock > 0 ? "instock" : "outofstock",
    low_stock_amount: 5,
    categories: [categoryTerm(seed.category)],
    tags: seed.tags.map(tagTerm),
    brands: [brandTerm(seed.brand)],
    attributes: buildAttributes(seed),
    images: [
      { id: seed.id * 10 + 1, src: `/products/${seed.slug}-1.webp`, alt: seed.name },
      { id: seed.id * 10 + 2, src: `/products/${seed.slug}-2.webp`, alt: `${seed.name}, second view on a desk` },
    ],
    average_rating: rating.average,
    rating_count: rating.count,
    related_ids: relatedIds(seed),
    meta_data: [
      { key: "warranty", value: warranty },
      { key: "story", value: JSON.stringify(seed.story) },
      { key: "highlights", value: JSON.stringify(seed.highlights) },
    ],
    date_created: seed.dateCreated,
  };
}

export const products: WooProduct[] = PRODUCT_SEEDS.map(buildProduct);

export const categories: WooCategory[] = CATEGORY_DEFS.map((def, index) => ({
  id: CATEGORY_ID_BASE + index,
  name: def.name,
  slug: def.slug,
  description: def.description,
  image: { id: 900 + index, src: `/categories/${def.slug}.webp`, alt: `${def.name} on a charcoal desk` },
  count: products.filter((p) => p.categories.some((c) => c.slug === def.slug)).length,
  parent: 0,
}));

export const brands: WooBrand[] = BRAND_SLUG_LIST.map((slug) => ({
  ...brandTerm(slug),
  description: BRAND_DEFS[slug].description,
  count: products.filter((p) => p.brands.some((b) => b.slug === slug)).length,
}));

export const reviews: WooReview[] = REVIEW_SEEDS.map((seed, index) => ({
  id: 5001 + index,
  product_id: seed.productId,
  reviewer: seed.reviewer,
  rating: seed.rating,
  review: seed.review,
  date_created: seed.date,
  verified: seed.verified,
}));
