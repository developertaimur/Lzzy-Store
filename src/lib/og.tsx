import type { ReactNode } from "react";

/**
 * Shared pieces for the Open Graph images (next/og). Social previews are always the charcoal brand card,
 * whatever the visitor's theme. WordPress: Rank Math / Yoast "default social image" + product featured image.
 */
export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_ALT = "Lzzy Tech — Your Setup. Your Standard.";

const COLORS = {
  charcoal: "#252724",
  line: "#3a3c37",
  white: "#FFFFFF", // all text on the Graphite card (R4)
  ivory: "#F5F3EE", // logo only: the dark logo keeps its colours
  olive: "#8E9370",
};

/** The brand mark for dark backgrounds (same paths as public/brand/lzzy-mark-dark.svg). */
function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={(size * 680) / 660} viewBox="460 170 660 680">
      <path fill={COLORS.ivory} d="M761 188 L648 696 L707 696 L594 831 C560 815 500 760 486 700 C482 680 484 668 488 652 L578 322 C588 290 610 265 640 251 Z" />
      <path fill={COLORS.olive} d="M751 433 L1098 433 L1019 531 L722 531 Z" />
      <path fill={COLORS.ivory} d="M868 532 L1018 532 L794 829 L635 829 Z" />
      <path fill={COLORS.olive} d="M918 721 L1053 721 L977 829 L837 829 Z" />
    </svg>
  );
}

/** Charcoal card: logo top left, content, footer line. A large faint mark sits on the right. */
export function OgFrame({ children, footer }: { children: ReactNode; footer: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        backgroundColor: COLORS.charcoal,
        color: COLORS.white,
        padding: "64px 72px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ position: "absolute", right: -40, top: 90, display: "flex", opacity: 0.07 }}>
        <Mark size={520} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Mark size={56} />
        <div style={{ display: "flex", fontSize: 34, letterSpacing: -1, color: COLORS.ivory }}>
          <span>Lzzy</span>
          <span style={{ color: COLORS.olive, marginLeft: 8 }}>Tech</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}>{children}</div>
      <div
        style={{
          display: "flex",
          borderTop: `2px solid ${COLORS.line}`,
          paddingTop: 24,
          fontSize: 24,
          color: COLORS.white,
        }}
      >
        {footer}
      </div>
    </div>
  );
}

export const OG_COLORS = COLORS;
