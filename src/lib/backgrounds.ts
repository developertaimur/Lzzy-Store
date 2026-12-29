import fs from "node:fs";
import path from "node:path";

/*
 * Decorative background images named in the client's redesign PDF (R5). The client has not supplied the files yet,
 * so every area that uses one is built with the master palette alone (plain Charcoal or Off-White) and keeps an
 * empty image slot. Do not crop these images out of the PDF or generate stand-ins: wait for the real files.
 *
 * To add one, put the file in public/backgrounds/ under the name below (.webp, .avif, .jpg or .png) and rebuild.
 * The slot finds it automatically; no code change is needed. Each image is a separate decorative CSS layer (cover,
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

const EXTENSIONS = ["webp", "avif", "jpg", "jpeg", "png"];

/** Public URL of a slot's image, or null while the file is missing. Server only (reads the file system at build). */
export function backgroundSrc(slot: BackgroundSlot): string | null {
  const name = BACKGROUND_SLOTS[slot];
  for (const ext of EXTENSIONS) {
    if (fs.existsSync(path.join(process.cwd(), "public", "backgrounds", `${name}.${ext}`))) {
      return `/backgrounds/${name}.${ext}`;
    }
  }
  return null;
}

/** Inline style for a slot's decorative layer: the image when present, nothing otherwise. */
export function backgroundStyle(slot: BackgroundSlot): { backgroundImage: string } | undefined {
  const src = backgroundSrc(slot);
  return src ? { backgroundImage: `url("${src}")` } : undefined;
}
