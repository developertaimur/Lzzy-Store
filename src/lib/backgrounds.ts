/*
 * Decorative background images named in the client's redesign PDF (R5). The client has not supplied the files yet,
 * so every area that uses one is built with the master palette alone (plain Charcoal or Off-White) and keeps an
 * empty image slot. Do not crop these images out of the PDF or generate stand-ins: wait for the real files.
 *
 * To add one, put the file in public/backgrounds/ under the name below (.webp, .avif, .jpg or .png) and rebuild
 * (or restart `npm run dev`). The slot finds it automatically; no code change is needed. next.config.ts lists the
 * files once at build time (LZ_BACKGROUNDS): on Vercel the server functions cannot read public/ at request time, so
 * a check per request would miss the files on dynamic pages such as /shop. Each image is a separate decorative CSS layer (cover,
 * never stretched) under the real text, logo and buttons, which stay HTML.
 */
export const BACKGROUND_SLOTS = {
  /** Top announcement bar: charcoal banner, cyan accents left, purple right. */
  announcement: "announcement-bar",
  /** Homepage hero (and the Shop by category intro): airy off-white geometric gradient. */
  airy: "airy-gradient",
  /** Category page banner: dark RGB abstract image behind the white title. */
  categoryBanner: "category-banner",
  /** Footer: near-black with a cyan glow lower left and a purple glow lower right. */
  footer: "footer",
  /** Compare page heading and sticky compare bar: charcoal with cyan streaks left, purple right. */
  compareBar: "compare-bar",
} as const;

export type BackgroundSlot = keyof typeof BACKGROUND_SLOTS;

/** Slot name → public URL, for the files present at build time (see next.config.ts). */
const FOUND: Partial<Record<string, string>> = JSON.parse(process.env.LZ_BACKGROUNDS || "{}");

/** Public URL of a slot's image, or null while the file is missing. */
export function backgroundSrc(slot: BackgroundSlot): string | null {
  return FOUND[BACKGROUND_SLOTS[slot]] ?? null;
}

/** Inline style for a slot's decorative layer: the image when present, nothing otherwise. */
export function backgroundStyle(slot: BackgroundSlot): { backgroundImage: string } | undefined {
  const src = backgroundSrc(slot);
  return src ? { backgroundImage: `url("${src}")` } : undefined;
}
