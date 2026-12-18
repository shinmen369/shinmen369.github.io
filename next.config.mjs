import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Treat MDX/MD files as pages (content lives in /blogs, /treks and about.mdx)
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],

  images: {
    // Modern formats keep the many photographs light on every device
    formats: ["image/avif", "image/webp"],
  },

  // Preserve old URLs from earlier versions of the site
  async redirects() {
    const blogRedirects = [
      ["blog1", "everest-base-camp-trek"],
      ["blog2", "langtang-valley-adventure"],
      ["blog3", "annapurna-circuit-experience"],
      ["blog4", "mustang-forbidden-kingdom"],
      ["blog5", "sunrise-at-poon-hill"],
      ["blog6", "bhaktapur-durbar-square"],
      ["blog7", "kathmandu-durbar-square"],
      ["blog8", "gosaikunda-lake-pilgrimage"],
      ["blog9", "beauty-of-pokhara"],
      ["blog10", "wildlife-in-chitwan"],
    ].map(([from, to]) => ({
      source: `/blog/${from}`,
      destination: `/blog/${to}`,
      permanent: true,
    }));

    return [
      { source: "/travels", destination: "/treks", permanent: true },
      { source: "/travel/:slug", destination: "/treks/:slug", permanent: true },
      { source: "/blog", destination: "/blogs", permanent: true },
      ...blogRedirects,
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
