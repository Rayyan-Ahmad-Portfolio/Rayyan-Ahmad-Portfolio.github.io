import type { NextConfig } from "next";

// BASE_PATH is set by the GitHub Pages workflow. It is empty when the repo is
// named <username>.github.io, and "/<repo-name>" for any other repo name.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  // Build plain HTML/CSS/JS into the "out" folder so GitHub Pages can host it.
  output: "export",
  basePath,
  images: { unoptimized: true },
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
