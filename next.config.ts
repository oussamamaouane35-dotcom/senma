import type { NextConfig } from "next";
import { readFileSync } from "node:fs";

// TMDB's free licence is non-commercial: with TMDB data, ads stay off unless TMDB_COMMERCIAL=1
let source = "none";
try { source = JSON.parse(readFileSync("data/catalog.json", "utf8")).source; } catch {}
const adsBlocked = source === "tmdb" && process.env.TMDB_COMMERCIAL !== "1";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.BASE_PATH || undefined, // set for GitHub project pages, e.g. /cinema-pro
  env: { NEXT_PUBLIC_BASE_PATH: process.env.BASE_PATH || "", NEXT_PUBLIC_ADS_BLOCKED: adsBlocked ? "1" : "", NEXT_PUBLIC_REPO: process.env.GITHUB_REPOSITORY || "oussamamaouane35-dotcom/senma" },
  trailingSlash: true,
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
