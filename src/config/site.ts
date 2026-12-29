/**
 * Central store settings. Everything the client may want to change lives here.
 * WordPress equivalent: WooCommerce → Settings (store address, shipping zones)
 * and the theme Customizer / options page. See WORDPRESS-NOTES.md.
 */

/** International format without "+" or leading zero, as wa.me expects (0327 6644558). */
export const WHATSAPP_NUMBER = "923276644558";

export const SITE = {
  name: "Lzzy Tech",
  tagline: "Your Setup. Your Standard.",
  description:
    "Keyboards, mice, headsets, monitors and desk accessories, delivered across Pakistan.",
  url: "https://lzzy.tech",
  locale: "en-PK",
  currency: "PKR",
} as const;

export const CONTACT = {
  phoneDisplay: "0327 6644558",
  phoneHref: "tel:+923276644558",
  whatsappDisplay: "0327 6644558",
  email: "lzzytechpk@gmail.com",
  /** Shown in the footer and on /contact. City only, as the client asked. */
  address: "Karachi, Pakistan",
  city: "Karachi",
  hours: "Mon to Sat, 11:00 am to 8:00 pm",
} as const;

/**
 * Shipping. Charges depend on parcel weight and delivery location and are confirmed with the customer before
 * dispatch (see /shipping), so the store shows no flat fee and no free-delivery threshold.
 * WooCommerce: a "Pakistan" shipping zone whose rate is set per order by the team (see WORDPRESS-NOTES.md §6).
 */
export const SHIPPING = {
  deliveryDays: "2–5 working days",
  /** Shown wherever a delivery charge would be. */
  chargeNote: "Confirmed before dispatch",
} as const;

/**
 * Bank transfer is the only payment method (no Cash on Delivery). Confirmed by the client; shown on the order page.
 * NayaPay is not offered yet: add it only once the client sends verified account details (never placeholders).
 * WooCommerce: Payments → Direct bank transfer (BACS) → account details (Bank name, Account name, Account number,
 * IBAN; put the branch in "Sort code" or the gateway instructions).
 */
export const BANK_DETAILS = {
  bankName: "Meezan Bank",
  accountTitle: "MUHAMMAD TALHA",
  accountNumber: "01360110957614",
  iban: "PK52MEZN0001360110957614",
  branch: "GARDEN WEST BR-KARACHI",
} as const;

export const PAYMENT = {
  /** WooCommerce gateway id and title. */
  method: "bacs",
  title: "Bank transfer",
  description: "Pay via IBFT, then send your receipt on WhatsApp",
} as const;

/**
 * Footer social icons, in the client's order. `href: null` shows the icon without a link: YouTube and TikTok stay
 * unlinked until the client sends the official channel addresses (never a placeholder or "#" link). Paste the URL
 * here to turn the icon into a link.
 */
export const SOCIALS: { label: "Instagram" | "Facebook" | "YouTube" | "TikTok"; href: string | null }[] = [
  { label: "Instagram", href: "https://www.instagram.com/lzzytechpk/" },
  { label: "Facebook", href: "https://www.facebook.com/lzzytechpk/" },
  { label: "YouTube", href: null },
  { label: "TikTok", href: null },
];

/** Top announcement bar messages (white on charcoal). `highlight` is shown in Bright Cyan. */
export const ANNOUNCEMENT = {
  delivery: { text: "Delivery across Pakistan in", highlight: SHIPPING.deliveryDays },
  warranty: "Local warranty on every product",
  /** Phones: one short line above the search field. */
  short: "Delivery across Pakistan · Local warranty",
} as const;

export type NavLink = { label: string; href: string };
/** A top-level nav entry: a link, or a group shown as a dropdown (desktop) and an expandable list (mobile). */
export type NavItem = NavLink | { label: string; children: NavLink[] };

/** "Support" dropdown in the header; the same pages are in the footer. */
export const SUPPORT_NAV: NavLink[] = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Shipping policy", href: "/shipping" },
  { label: "Terms and conditions", href: "/terms" },
  { label: "Return policy", href: "/returns" },
  { label: "Contact", href: "/contact" },
];

/** The header shows a live count after "Compare", e.g. "Compare (2)". No Brands entry: brand browsing was removed. */
export const MAIN_NAV: NavItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Deals", href: "/deals" },
  { label: "Compare", href: "/compare" },
  { label: "Support", children: SUPPORT_NAV },
];

/**
 * Footer link columns (client footer spec, R5). No Brands link (brand browsing stays removed) and no Track your order
 * (there is no tracking page). "PC components" opens the PC components group on /categories, the closest existing
 * page (there is no separate PC components route). The Contact column is built from CONTACT in the footer itself.
 */
export const FOOTER_NAV: { title: string; links: NavLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All products", href: "/shop" },
      { label: "Categories", href: "/categories" },
      { label: "PC components", href: "/categories#pc-components" },
      { label: "Deals", href: "/deals" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Shipping policy", href: "/shipping" },
      { label: "Return policy", href: "/returns" },
      { label: "Support", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms and conditions", href: "/terms" },
    ],
  },
];

/** Builds a wa.me link with a pre-filled, URL-encoded message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
