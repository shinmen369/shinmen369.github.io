import createMDX from "@next/mdx";

/**
 * STATIC EXPORT BUILD (GitHub Pages)
 *
 * `next build` emits a fully static site into /out, which the
 * `.github/workflows/deploy.yml` workflow publishes to GitHub Pages.
 * The site is served from the root of https://shinmen369.github.io,
 * so no basePath is required.
 *
 * Static export does not support server-side features, so
 * `redirects()` / `images.optimization` are disabled here. The
 * original server-capable configuration (legacy URL redirects,
 * image optimisation, `npm start`) is preserved on the
 * `server-rendered` branch for future deployment to a Node host.
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: "export",

  // Directory-style URLs (…/treks/) — the only URL shape every static
  // host resolves reliably, and it keeps canonicals consistent.
  trailingSlash: true,

  // Treat MDX/MD files as pages (content lives in /blogs, /treks and about.mdx)
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],

  images: {
    // Static hosts have no image optimiser; next/image falls back to
    // emitting the original file (still lazy-loaded + sized correctly).
    unoptimized: true,
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
