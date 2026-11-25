// Static export so the site can be hosted free on GitHub Pages.
// BASE_PATH is set automatically by the GitHub Actions workflow
// (e.g. "/portfolio" for github.com/you/portfolio). Leave it empty locally.
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
