/**
 * Central store settings. Everything the client may want to change lives here.
 * WordPress equivalent: WooCommerce → Settings (store address, shipping zones)
 * and the theme Customizer / options page. See WORDPRESS-NOTES.md.
 */

/** International format without "+" or leading zero, as wa.me expects. Placeholder — client will change. */
export const WHATSAPP_NUMBER = "923000000000";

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
  phoneDisplay: "+92 300 0000000",
  phoneHref: "tel:+923000000000",
  whatsappDisplay: "+92 300 0000000",
  email: "hello@lzzy.tech",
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
 * Bank transfer is the only payment method (no Cash on Delivery). Placeholders: the client will change them.
 * WooCommerce: Payments → Direct bank transfer (BACS) → account details.
 */
export const BANK_DETAILS = {
  bankName: "Bank name",
  accountTitle: "Lzzy Tech",
  accountNumber: "0000 0000000000",
  iban: "PK00 BANK 0000 0000 0000 0000",
} as const;

export const PAYMENT = {
  /** WooCommerce gateway id and title. */
  method: "bacs",
  title: "Bank Transfer",
  description: "Pay via IBFT, then send your receipt on WhatsApp",
} as const;

export const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com/lzzytechpk/" },
  { label: "Instagram", href: "https://www.instagram.com/lzzytech/" },
] as const;

/** Shown below 640px so the bar stays on one line. */
export const ANNOUNCEMENT_SHORT = "Delivery across Pakistan · Local warranty";

export const ANNOUNCEMENT = "Delivery across Pakistan in 2–5 working days · Local warranty on every product";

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

export const MAIN_NAV: NavItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
  { label: "Deals", href: "/deals" },
  { label: "Support", children: SUPPORT_NAV },
];

export const FOOTER_NAV: { title: string; links: NavLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All products", href: "/shop" },
      { label: "Categories", href: "/categories" },
      { label: "Brands", href: "/brands" },
      { label: "Deals", href: "/deals" },
      { label: "Wishlist", href: "/wishlist" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Shipping policy", href: "/shipping" },
      { label: "Return policy", href: "/returns" },
      { label: "Contact us", href: "/contact" },
      { label: "About Lzzy Tech", href: "/about" },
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
