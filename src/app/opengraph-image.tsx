import { ImageResponse } from "next/og";
import { SHIPPING, SITE } from "@/config/site";
import { OG_ALT, OG_COLORS, OG_SIZE, OgFrame } from "@/lib/og";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

/** Default social preview for every page without its own (products have one each). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <OgFrame footer={`Cash on Delivery across Pakistan · Delivery in ${SHIPPING.deliveryDays} · lzzy.tech`}>
        <div style={{ display: "flex", fontSize: 92, lineHeight: 1.02, letterSpacing: -3 }}>{SITE.tagline}</div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 32, lineHeight: 1.35, color: OG_COLORS.muted }}>
          Keyboards, mice, headsets, monitors and desk accessories, chosen for people who care about their setup.
        </div>
      </OgFrame>
    ),
    size,
  );
}
