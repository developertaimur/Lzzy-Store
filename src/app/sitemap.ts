import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { getBrands, getCategories, getProducts } from "@/lib/api";

/**
 * /sitemap.xml. Cart, checkout, order received and wishlist are private (noindex) and left out.
 * WordPress: Rank Math / Yoast generate this (product, product_cat, product_brand and page sitemaps).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ items: products }, categories, brands] = await Promise.all([
    getProducts({ perPage: 1000 }),
    getCategories(),
    getBrands(),
  ]);
  const url = (path: string) => new URL(path, SITE.url).toString();

  const pages: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "daily", priority: 1 },
    { url: url("/shop"), changeFrequency: "daily", priority: 0.9 },
    { url: url("/deals"), changeFrequency: "daily", priority: 0.8 },
    { url: url("/categories"), changeFrequency: "weekly", priority: 0.7 },
    { url: url("/brands"), changeFrequency: "weekly", priority: 0.6 },
    ...["/about", "/contact", "/faq", "/shipping", "/returns"].map((path) => ({
      url: url(path),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...["/privacy", "/terms"].map((path) => ({ url: url(path), changeFrequency: "yearly" as const, priority: 0.2 })),
  ];

  return [
    ...pages,
    ...categories.map((c) => ({ url: url(`/category/${c.slug}`), changeFrequency: "weekly" as const, priority: 0.7 })),
    ...brands.map((b) => ({ url: url(`/brand/${b.slug}`), changeFrequency: "weekly" as const, priority: 0.6 })),
    ...products.map((p) => ({
      url: url(`/product/${p.slug}`),
      lastModified: new Date(p.date_created),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
