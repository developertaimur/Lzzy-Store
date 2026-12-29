import Image from "next/image";
import { cn } from "@/lib/cn";

/*
 * The client's Lzzy Tech logo (Revision 5), used exactly as supplied in `requirment/`:
 *   public/logo/lzzy-tech-logo.png         charcoal + cyan, for light backgrounds ("LzzyTech Cyan and Charcoal Logo.png")
 *   public/logo/lzzy-tech-logo-white.png   white + cyan, for dark backgrounds ("LzzyTech Cyan and White Logo.png")
 * Both files are 2172 × 724 with a transparent margin around the artwork. The box below is the artwork's own bounding
 * box (plus a few pixels of clear space), so only transparent pixels fall outside it: the artwork itself is never
 * cropped, stretched, redrawn or recoloured, and there is no solid box behind it. If transparent replacement files
 * arrive with a different canvas, update ART below. The files live in public/logo, not public/brand: `/brand/…` addresses
 * redirect to /shop (old brand pages, next.config.ts).
 */
const FILE = { width: 2172, height: 724 };
const ART = { left: 208, top: 138, width: 1771, height: 426 };
const imageStyle = {
  width: `${(FILE.width / ART.width) * 100}%`,
  left: `${(-ART.left / ART.width) * 100}%`,
  top: `${(-ART.top / ART.height) * 100}%`,
  height: "auto",
} as const;

/**
 * Light theme shows the charcoal logo and dark theme the white one. `onDark` always shows the white logo, for
 * sections that are charcoal in both themes (footer). Size it with a height class (default h-8); the width follows.
 */
export function Logo({
  className,
  onDark = false,
  priority = false,
}: {
  className?: string;
  onDark?: boolean;
  priority?: boolean;
}) {
  // Only one of the two images is displayed at a time, so screen readers hear "Lzzy Tech" once.
  const common = { width: FILE.width, height: FILE.height, sizes: "260px", priority, style: imageStyle };
  return (
    <span
      className={cn("relative block h-8 shrink-0 overflow-hidden", className)}
      style={{ aspectRatio: `${ART.width} / ${ART.height}` }}
    >
      {!onDark && (
        <Image {...common} alt="Lzzy Tech" src="/logo/lzzy-tech-logo.png" className="absolute max-w-none dark:hidden" />
      )}
      <Image
        {...common}
        alt="Lzzy Tech"
        src="/logo/lzzy-tech-logo-white.png"
        className={cn("absolute max-w-none", !onDark && "hidden dark:block")}
      />
    </span>
  );
}
