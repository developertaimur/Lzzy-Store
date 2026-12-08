/**
 * Home page content the client may want to edit.
 * WordPress: hero slides become a "Hero" ACF repeater (or a Cover block per slide) on the front page.
 */
export type HeroSlideConfig = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  secondary: { label: string; href: string };
  /** Product shown in the visual. */
  productSlug: string;
};

export const HERO_SLIDES: HeroSlideConfig[] = [
  {
    id: "setup",
    eyebrow: "Computer accessories, delivered across Pakistan",
    title: "Your Setup. Your Standard.",
    body: "Keyboards, mice and headsets chosen for how they feel after eight hours, not eight minutes. Pay in cash when it arrives.",
    cta: { label: "Shop all", href: "/shop" },
    secondary: { label: "Browse categories", href: "/categories" },
    productSlug: "keychron-k2-pro",
  },
  {
    id: "precision",
    eyebrow: "Mice",
    title: "Precision you can feel.",
    body: "From ultralight esports shapes to sculpted all-day mice. Clean sensors, crisp clicks, local warranty.",
    cta: { label: "Shop mice", href: "/category/mice" },
    secondary: { label: "Logitech", href: "/brand/logitech" },
    productSlug: "logitech-g502-x-plus",
  },
  {
    id: "comfort",
    eyebrow: "Headsets",
    title: "Comfort for the long sessions.",
    body: "Soft ear cushions, clear microphones and sound that stays easy on the ears through classes, calls and late games.",
    cta: { label: "Shop headsets", href: "/category/headsets" },
    secondary: { label: "HyperX", href: "/brand/hyperx" },
    productSlug: "hyperx-cloud-ii",
  },
];

/** Hero autoplay interval. Paused on hover, focus, the pause button and with reduced motion. */
export const HERO_INTERVAL_MS = 7000;

/** Four promises under the hero. WordPress: a Columns block (or ACF repeater) on the front page. */
export const TRUST_ITEMS = [
  { id: "cod", title: "Cash on Delivery", body: "Pay when it arrives, anywhere in Pakistan." },
  { id: "delivery", title: "Fast nationwide delivery", body: "2–5 working days. Free over Rs 10,000." },
  { id: "warranty", title: "Local warranty", body: "Claims handled by us in Lahore." },
  { id: "replacement", title: "7-day replacement", body: "Faulty on arrival? We replace it." },
] as const;

/**
 * "Build your setup" bundle on the home page: one of each, the shopper can untick items.
 * WordPress: a "Setup bundle" ACF field group (relationship field of products) on the front page.
 */
export const SETUP_BUNDLE = {
  eyebrow: "Build your setup",
  title: "The everyday desk, sorted.",
  body: "A tenkeyless keyboard, a light all-day mouse, a headset for calls and games, and a desk mat to tie it together. Untick anything you already own.",
  productSlugs: ["royal-kludge-rk84", "razer-deathadder-v3", "hyperx-cloud-ii", "lzzy-olive-desk-mat"],
} as const;

/** Newsletter block. Local-only in the demo; WordPress: Mailchimp for WP or MailPoet form. */
export const NEWSLETTER = {
  title: "New arrivals and restocks, once a fortnight.",
  body: "One short email when something good lands or a sold-out item is back. No spam, unsubscribe in one click.",
} as const;
