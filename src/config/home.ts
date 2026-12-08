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
