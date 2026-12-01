// The site is exported as plain HTML (the `out` folder), so any static host can serve it.
// To serve it from a sub-folder (for example /Portfolio on GitHub Pages), build with
// PAGES_BASE_PATH set to that folder. Without it the site runs at the root.
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactCompiler: true,
};

export default nextConfig;
