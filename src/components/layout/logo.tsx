import { cn } from "@/lib/cn";

/**
 * The Lzzy Tech "LZ" mark, inlined so it follows the theme.
 * Charcoal parts use `currentColor` (ink in light theme, ivory in dark theme);
 * olive parts use the logo olive token (kept as it was when the site accent changed in R4). Same paths as /public/brand/lzzy-mark.svg — never redraw.
 *
 * `onDark` locks colors for charcoal sections (footer, hero) that are dark in both themes.
 */
type LogoProps = {
  className?: string;
  /** Show the "Lzzy Tech" wordmark next to the mark. */
  withWordmark?: boolean;
  onDark?: boolean;
  markClassName?: string;
};

export function LogoMark({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  const olive = onDark ? "fill-olive-on-dark" : "fill-logo-olive";
  return (
    <svg
      viewBox="460 170 660 680"
      className={cn("shrink-0", onDark ? "text-ivory" : "text-ink", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M761 188 L648 696 L707 696 L594 831 C560 815 500 760 486 700 C482 680 484 668 488 652 L578 322 C588 290 610 265 640 251 Z"
      />
      <path className={olive} d="M751 433 L1098 433 L1019 531 L722 531 Z" />
      <path fill="currentColor" d="M868 532 L1018 532 L794 829 L635 829 Z" />
      <path className={olive} d="M918 721 L1053 721 L977 829 L837 829 Z" />
    </svg>
  );
}

export function Logo({ className, withWordmark = true, onDark = false, markClassName }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark onDark={onDark} className={cn("h-8 w-8", markClassName)} />
      {withWordmark && (
        <span
          className={cn(
            "font-display text-[1.375rem] font-extrabold leading-none tracking-tightest",
            onDark ? "text-ivory" : "text-ink",
          )}
        >
          Lzzy <span className={onDark ? "text-olive-on-dark" : "text-logo-olive"}>Tech</span>
        </span>
      )}
    </span>
  );
}
