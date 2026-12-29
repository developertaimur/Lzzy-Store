import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";

/**
 * Shared pieces for the Open Graph images (next/og). Social previews are always the Charcoal brand card with the
 * client's white and cyan logo, whatever the visitor's theme. WordPress: Rank Math / Yoast "default social image"
 * + product featured image.
 */
export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_ALT = "Lzzy Tech — Your Setup. Your Standard.";

const COLORS = {
  charcoal: "#15191C",
  line: "#333B42",
  white: "#FFFFFF",
  cyan: "#00AEC5", // 6.6:1 on Charcoal
  purple: "#7C3AED",
};

/** The client's logo for dark backgrounds (public/logo), unchanged, as a data URL for the image renderer. */
const LOGO_WHITE = `data:image/png;base64,${readFileSync(
  path.join(process.cwd(), "public/logo/lzzy-tech-logo-white.png"),
).toString("base64")}`;
/** The PNG is 2172 × 724 with a transparent margin round the artwork (artwork starts at 214, 146). */
const LOGO = { width: 2172, height: 724, left: 214, top: 146 };

function Logo({ width }: { width: number }) {
  const scale = width / LOGO.width;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> only
    <img
      src={LOGO_WHITE}
      alt=""
      width={width}
      height={Math.round(LOGO.height * scale)}
      style={{ marginLeft: -Math.round(LOGO.left * scale), marginTop: -Math.round(LOGO.top * scale) }}
    />
  );
}

/** Charcoal card: logo top left, content, footer line; a thin cyan-to-purple accent along the top. */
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
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          // An explicit width: in satori "100%" resolves against the padded content box and stops short of the edge.
          width: OG_SIZE.width,
          height: 8,
          display: "flex",
          backgroundImage: `linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.purple})`,
        }}
      />
      <div style={{ display: "flex", height: 60, overflow: "hidden" }}>
        <Logo width={300} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>{children}</div>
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
