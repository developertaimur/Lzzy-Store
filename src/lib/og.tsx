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

const LOGO_FILE = "public/logo/lzzy-tech-logo-white.png";
let logoWhite: string | null | undefined;

/**
 * The client's logo for dark backgrounds (public/logo), unchanged, as a data URL for the image renderer.
 * Read on first use, never when this module loads: every page imports this module through the opengraph-image
 * metadata, and on Vercel the server functions of dynamic pages (/shop, /deals) have no public/ folder. The two
 * image routes are prerendered at build time, and next.config.ts adds the file to them for on-demand renders.
 * If the file is still missing the card is drawn without the logo instead of failing.
 */
function logoWhiteSrc(): string | null {
  if (logoWhite === undefined) {
    try {
      logoWhite = `data:image/png;base64,${readFileSync(path.join(process.cwd(), LOGO_FILE)).toString("base64")}`;
    } catch (error) {
      console.error(`Open Graph image: ${LOGO_FILE} could not be read; drawing the card without the logo.`, error);
      logoWhite = null;
    }
  }
  return logoWhite;
}
/** The PNG is 2172 × 724 with a transparent margin round the artwork (artwork starts at 214, 146). */
const LOGO = { width: 2172, height: 724, left: 214, top: 146 };

function Logo({ width }: { width: number }) {
  const src = logoWhiteSrc();
  if (!src) return null;
  const scale = width / LOGO.width;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> only
    <img
      src={src}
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
