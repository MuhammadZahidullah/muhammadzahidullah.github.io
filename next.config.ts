import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain files, so GitHub Pages can host the site without a server.
  output: "export",
  // GitHub Pages serves /projects/hirenear/ from hirenear/index.html.
  trailingSlash: true,
  // Images are resized before they are committed; there is no image server.
  images: { unoptimized: true },
};

export default nextConfig;
