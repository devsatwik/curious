/** @type {import('next').NextConfig} */

// In CI (GitHub Pages) the site is served from https://devsatwik.github.io/curious
// so it needs a base path. Local dev stays at the root.
const isCI = process.env.GITHUB_ACTIONS === "true";
const repoBase = "/curious";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isCI ? repoBase : "",
  images: { unoptimized: true },
};

export default nextConfig;
