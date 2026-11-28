/**
 * Built as a fully static site for GitHub Pages (see .github/workflows/deploy.yml).
 * NEXT_PUBLIC_BASE_PATH is "/naturos" there, because Pages serves the site at diegunther.github.io/naturos/.
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
