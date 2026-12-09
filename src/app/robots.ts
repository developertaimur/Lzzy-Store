import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";

/** /robots.txt. WordPress: Rank Math / Yoast robots editor (WooCommerce already noindexes cart and checkout). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cart", "/checkout", "/order-success", "/wishlist", "/*?*debugStock="],
    },
    sitemap: new URL("/sitemap.xml", SITE.url).toString(),
    host: SITE.url,
  };
}
