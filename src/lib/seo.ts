import type { Metadata } from "next";
import { SITE } from "@/config/site";

/**
 * Per-page metadata with matching Open Graph tags (Next replaces, not merges, a parent's `openGraph`,
 * so each page repeats the site-wide fields). The OG image comes from the nearest opengraph-image file.
 * WordPress: Rank Math / Yoast fill the same tags from the page title and meta description.
 */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  /** Canonical path, e.g. "/shop". Omit for private pages. */
  path?: string;
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    ...(path ? { alternates: { canonical: path } } : {}),
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: `${title} | ${SITE.name}`,
      description,
      siteName: SITE.name,
      locale: "en_PK",
      type: "website",
      ...(path ? { url: path } : {}),
    },
  };
}
