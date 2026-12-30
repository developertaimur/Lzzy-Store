import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

/**
 * Background images (R5, src/lib/backgrounds.ts): which files are in public/backgrounds, found once at build time and
 * passed to the code as LZ_BACKGROUNDS. Vercel's server functions cannot read public/ at request time, so dynamic
 * pages (/shop, /deals) cannot look for the files themselves. Preference when a name has several files: webp, avif,
 * jpg, jpeg, png. Adding a file needs a rebuild (or a restart of `npm run dev`).
 */
function backgroundFiles(): Record<string, string> {
  const dir = path.join(process.cwd(), "public", "backgrounds");
  const found: Record<string, string> = {};
  if (!fs.existsSync(dir)) return found;
  const files = fs.readdirSync(dir);
  for (const ext of ["webp", "avif", "jpg", "jpeg", "png"]) {
    for (const file of files) {
      const { name, ext: fileExt } = path.parse(file);
      if (fileExt.slice(1).toLowerCase() === ext && !(name in found)) found[name] = `/backgrounds/${file}`;
    }
  }
  return found;
}

/** Read at request time by the Open Graph image routes when they are not prerendered (src/lib/og.tsx). */
const OG_LOGO = ["./public/logo/lzzy-tech-logo-white.png"];

const nextConfig: NextConfig = {
  // Put <title>, description and Open Graph tags in <head> for every visitor (not streamed into <body>),
  // so link previews and SEO tools always see them. The catalogue is local, so metadata is instant.
  htmlLimitedBots: /.*/,
  env: {
    LZ_BACKGROUNDS: JSON.stringify(backgroundFiles()),
  },
  // public/ is not part of the server functions on Vercel; these routes read the logo from disk.
  outputFileTracingIncludes: {
    "/opengraph-image": OG_LOGO,
    "/product/\\[slug\\]/opengraph-image": OG_LOGO,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // The combined page was split into the client's two policies (Shipping policy and Return policy).
      { source: "/shipping-returns", destination: "/shipping", permanent: true },
      // Brand browsing was removed (client request); old links land on the full shop instead of a 404.
      { source: "/brands", destination: "/shop", permanent: true },
      { source: "/brand/:slug", destination: "/shop", permanent: true },
    ];
  },
};

export default nextConfig;
