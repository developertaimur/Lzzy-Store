import type { CategorySlug } from "./catalogue-types";

/**
 * Product categories (WooCommerce product_cat terms, all top level). Kept apart from the catalogue so small client
 * modules (e.g. the compare config) can read names without loading every product.
 */
export type CategoryDef = { slug: CategorySlug; name: string; description: string };

export const CATEGORY_DEFS: CategoryDef[] = [
  { slug: "keyboards", name: "Keyboards", description: "Mechanical and low-profile keyboards for typing all day and playing all night." },
  { slug: "mice", name: "Mice", description: "Precise wired and wireless mice, from ultralight esports shapes to all-day ergonomic designs." },
  { slug: "headsets", name: "Headsets", description: "Comfortable headsets with clear microphones for calls, classes and long gaming sessions." },
  { slug: "monitors", name: "Monitors", description: "Sharp, fast displays for work and play, from 24-inch 170Hz panels to 34-inch ultrawides." },
  { slug: "webcams", name: "Webcams", description: "Full HD webcams that make you look clear on every meeting, class and stream." },
  { slug: "mousepads", name: "Mousepads", description: "Cloth mousepads and felt desk mats that give your mouse a smooth glide and your desk a calm base." },
  { slug: "microphones", name: "Microphones", description: "USB microphones for streaming, podcasts and clearer voice on calls." },
  { slug: "controllers", name: "Controllers", description: "Wireless controllers for PC, laptop and console gaming." },
  { slug: "accessories", name: "Accessories", description: "Hubs, monitor arms and coolers that make a setup tidier and more comfortable." },
  // PC components (flat, parent 0). No demo products yet: each page shows an empty state until products are added.
  { slug: "processors-cpu", name: "Processors (CPU)", description: "Desktop processors for gaming, editing and everyday builds, with cores, clock speed and socket listed." },
  { slug: "motherboards", name: "Motherboards", description: "Motherboards for every common socket and size, from compact Micro-ATX to full ATX boards." },
  { slug: "graphics-cards-gpu", name: "Graphics Cards (GPU)", description: "Graphics cards for smooth gaming, streaming and creative work." },
  { slug: "ram-memory", name: "RAM / Memory", description: "Desktop memory kits in DDR4 and DDR5, matched by capacity and speed." },
  { slug: "storage-ssd-hdd", name: "Storage (SSD / HDD)", description: "Fast NVMe and SATA SSDs plus high-capacity hard drives for games, projects and backups." },
  { slug: "power-supplies-psu", name: "Power Supplies (PSU)", description: "Reliable power supplies with clear wattage and efficiency ratings." },
  { slug: "pc-cases", name: "PC Cases", description: "Cases with good airflow and room for your graphics card, from compact builds to full towers." },
  { slug: "cpu-coolers", name: "CPU Coolers", description: "Air and liquid coolers that keep your processor cool and quiet under load." },
  { slug: "case-fans", name: "Case Fans", description: "Quiet, high-airflow fans that keep the whole build cool." },
  // Revision 3: names exactly as in the client's "Category Additions" list. Flat (parent 0), empty until products are added.
  { slug: "ps5", name: "PS5", description: "PS5 consoles, games and accessories for playing at home." },
  { slug: "steering-wheels", name: "Steering Wheels", description: "Racing wheels and pedal sets for driving games on PC and console." },
  { slug: "speakers", name: "Speakers", description: "Desktop and portable speakers for music, films and games." },
  { slug: "power-banks", name: "Power Banks", description: "Portable power banks that keep your phone, earbuds and laptop charged on the go." },
  { slug: "chargers", name: "Chargers", description: "Wall chargers and fast-charging adapters for phones, tablets and laptops." },
  { slug: "earbuds-earphones", name: "Earbuds & Earphones", description: "Wireless earbuds and wired earphones for music, calls and gaming." },
  { slug: "smart-watches-smart-bands", name: "Smart Watches & Smart Bands", description: "Smart watches and fitness bands that track your day, workouts and sleep." },
  { slug: "wifi-routers", name: "WiFi Routers", description: "Wi-Fi routers for fast, stable internet in every room of your home or office." },
];

/**
 * Groups on the Shop by category page (client page reference, R5: peripherals, PC components and accessories).
 * Presentation only: the categories stay flat in WooCommerce. A category missing from every group (a new one added
 * later) is shown in the last group. The "pc-components" id is the anchor the footer and homepage link to.
 */
export const CATEGORY_GROUPS: { id: string; title: string; slugs: CategorySlug[] }[] = [
  {
    id: "peripherals",
    title: "Peripherals",
    slugs: ["keyboards", "mice", "headsets", "monitors", "webcams", "mousepads", "microphones", "controllers"],
  },
  {
    id: "pc-components",
    title: "PC components",
    slugs: [
      "processors-cpu",
      "motherboards",
      "graphics-cards-gpu",
      "ram-memory",
      "storage-ssd-hdd",
      "power-supplies-psu",
      "pc-cases",
      "cpu-coolers",
      "case-fans",
    ],
  },
  {
    id: "accessories-and-more",
    title: "Accessories and more",
    slugs: [
      "accessories",
      "ps5",
      "steering-wheels",
      "speakers",
      "power-banks",
      "chargers",
      "earbuds-earphones",
      "smart-watches-smart-bands",
      "wifi-routers",
    ],
  },
];
