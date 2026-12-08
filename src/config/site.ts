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
    "Keyboards, mice, headsets, monitors and desk accessories, delivered across Pakistan with Cash on Delivery.",
  url: "https://lzzy.tech",
  locale: "en-PK",
  currency: "PKR",
} as const;

export const CONTACT = {
  phoneDisplay: "+92 300 0000000",
  phoneHref: "tel:+923000000000",
  whatsappDisplay: "+92 300 0000000",
  email: "hello@lzzy.tech",
  address: "Shop 00, Hafeez Centre, Gulberg III, Lahore",
  hours: "Mon to Sat, 11:00 am to 8:00 pm",
} as const;

/** Shipping rules. WooCommerce: a "Pakistan" shipping zone with flat rate + free shipping minimum. */
export const SHIPPING = {
  deliveryFee: 250,
  freeDeliveryThreshold: 10_000,
  deliveryDays: "2–5 working days",
} as const;

/** Shown below 640px so the bar stays on one line. */
export const ANNOUNCEMENT_SHORT = "Free delivery over Rs 10,000 · COD nationwide";

export const ANNOUNCEMENT =
  "Free delivery on orders above Rs 10,000 · Cash on Delivery nationwide";

export type NavLink = { label: string; href: string };

export const MAIN_NAV: NavLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
  { label: "Deals", href: "/deals" },
  { label: "Contact", href: "/contact" },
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
      { label: "Shipping & returns", href: "/shipping-returns" },
      { label: "Contact us", href: "/contact" },
      { label: "About Lzzy Tech", href: "/about" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms & conditions", href: "/terms" },
    ],
  },
];

/** Builds a wa.me link with a pre-filled, URL-encoded message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
