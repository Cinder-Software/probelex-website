import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages: tamamen statik çıktı (out/).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Özel alan adı bağlanana kadar Pages adresi /probelex-website altındadır; workflow bu değeri verir.
  basePath: process.env.PAGES_BASE_PATH || undefined,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
