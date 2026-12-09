import { ImageResponse } from "next/og";
import { getProduct, getProductSlugs } from "@/lib/api";
import { formatPKR, getPrice, getRegularPrice, isOnSale } from "@/lib/price";
import { OG_ALT, OG_COLORS, OG_SIZE, OgFrame } from "@/lib/og";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getProductSlugs()).map((slug) => ({ slug }));
}

/**
 * Per-product social preview (WhatsApp, Facebook, X): brand, name and price.
 * WordPress: the product's featured image is used instead (Rank Math / Yoast).
 */
export default async function ProductOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProduct((await params).slug);
  const name = product?.name ?? "Lzzy Tech";
  const eyebrow = product ? [product.brands[0]?.name, product.categories[0]?.name].filter(Boolean).join(" · ") : "";
  const sale = product ? isOnSale(product) : false;

  return new ImageResponse(
    (
      <OgFrame footer="Cash on Delivery across Pakistan · Local warranty · lzzy.tech">
        {eyebrow && (
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: OG_COLORS.olive }}>
            {eyebrow}
          </div>
        )}
        <div style={{ display: "flex", marginTop: 18, fontSize: name.length > 34 ? 68 : 80, lineHeight: 1.05, letterSpacing: -2 }}>
          {name}
        </div>
        {product && (
          <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 34 }}>
            <span style={{ fontSize: 56 }}>{formatPKR(getPrice(product))}</span>
            {sale && (
              <span style={{ fontSize: 32, color: OG_COLORS.muted, textDecoration: "line-through" }}>
                {formatPKR(getRegularPrice(product))}
              </span>
            )}
          </div>
        )}
      </OgFrame>
    ),
    size,
  );
}
