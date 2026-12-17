import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Put <title>, description and Open Graph tags in <head> for every visitor (not streamed into <body>),
  // so link previews and SEO tools always see them. The catalogue is local, so metadata is instant.
  htmlLimitedBots: /.*/,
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
