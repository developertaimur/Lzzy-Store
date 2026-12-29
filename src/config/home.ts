/**
 * Home page content the client may want to edit (layout from the client's homepage reference, R5).
 * WordPress: front-page ACF fields (hero text, buttons, product relationship) or a Cover block.
 */
export const HERO = {
  eyebrow: "Level up your setup",
  /** The highlighted words are shown in Bright Cyan. */
  title: { before: "Premium ", highlight: "gaming &", after: " PC gear in Pakistan" },
  body: "Keyboards, mice, headsets, PC components and more, all in one place.",
  cta: { label: "Shop now", href: "/shop" },
  secondary: { label: "Explore PC components", href: "/categories#pc-components" },
  /** Real product photos in the hero visual: large, top right, bottom right. */
  productSlugs: ["keychron-k2-pro", "hyperx-cloud-ii", "logitech-g502-x-plus"],
} as const;

/**
 * The six "Shop by category" tiles on the home page, in order. A category slug opens that category; "pc-components"
 * is the PC components group on /categories (the store has nine separate PC component categories).
 */
export const HOME_CATEGORY_TILES = ["keyboards", "mice", "headsets", "pc-components", "monitors", "accessories"] as const;

/** Four promises under the hero. WordPress: a Columns block (or ACF repeater) on the front page. */
export const TRUST_ITEMS = [
  { id: "delivery", title: "Nationwide delivery", body: "2–5 working days, anywhere in Pakistan." },
  { id: "payment", title: "Bank transfer", body: "Pay by IBFT, send your receipt on WhatsApp." },
  { id: "warranty", title: "Local warranty", body: "Claims handled by us in Karachi." },
  { id: "genuine", title: "Genuine products", body: "From authorised distributors, checked before dispatch." },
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
