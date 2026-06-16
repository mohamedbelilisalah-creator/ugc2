import type { NextConfig } from "next";

// When building for GitHub Pages, the CI workflow sets NEXT_PUBLIC_BASE_PATH
// to "/ugc2" (the repo name) so assets resolve under the project subpath.
// Locally it's empty, so `npm run dev` keeps working at "/".
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export", // static HTML export -> /out (works on GitHub Pages)
  basePath,
  trailingSlash: true, // emit index.html in each folder so Pages serves them
  images: {
    unoptimized: true, // no image optimizer on static hosting
  },
};

export default nextConfig;
