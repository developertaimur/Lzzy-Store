import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Put <title>, description and Open Graph tags in <head> for every visitor (not streamed into <body>),
  // so link previews and SEO tools always see them. The catalogue is local, so metadata is instant.
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
