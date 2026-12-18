// scripts/generateSitemap.js
// Builds public/sitemap.xml from the static routes plus blogs/ and treks/.
// Set NEXT_PUBLIC_SITE_URL to override the canonical domain.
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ||
  "https://shinmen369.github.io").replace(/\/$/, "");
const outputFile = path.join(process.cwd(), "public", "sitemap.xml");

const STATIC_ROUTES = [
  { path: "/", priority: "1.0" },
  { path: "/treks", priority: "0.9" },
  { path: "/about", priority: "0.7" },
  { path: "/blogs", priority: "0.8" },
  { path: "/gallery", priority: "0.6" },
  { path: "/contact", priority: "0.7" },
  { path: "/search", priority: "0.4" },
];

function collectionUrls(dir, routePrefix) {
  return fs
    .readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file))
    .map((filename) => {
      const slug = filename.replace(/\.mdx?$/, "");
      const { data } = matter(fs.readFileSync(path.join(dir, filename), "utf-8"));
      return {
        path: `/${routePrefix}/${slug}`,
        priority: routePrefix === "treks" ? "0.8" : "0.6",
        lastmod: data.date || undefined,
      };
    });
}

function generate() {
  const urls = [
    ...STATIC_ROUTES,
    ...collectionUrls(path.join(process.cwd(), "blogs"), "blog"),
    ...collectionUrls(path.join(process.cwd(), "treks"), "treks"),
  ];

  const today = new Date().toISOString().slice(0, 10);

  // Directory-style URLs to match next.config `trailingSlash: true`
  const withSlash = (p) => (p === "/" || p.endsWith("/") ? p : `${p}/`);

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls.map(({ path: p, priority, lastmod }) =>
      [
        `  <url>`,
        `    <loc>${SITE_URL}${withSlash(p)}</loc>`,
        `    <lastmod>${lastmod || today}</lastmod>`,
        `    <changefreq>${p === "/" || p.startsWith("/blog") || p.startsWith("/treks") ? "weekly" : "monthly"}</changefreq>`,
        `    <priority>${priority}</priority>`,
        `  </url>`,
      ].join("\n")
    ),
    `</urlset>`,
    ``,
  ].join("\n");

  fs.writeFileSync(outputFile, xml, "utf-8");
  console.log(`Sitemap generated: ${urls.length} URLs -> ${outputFile}`);
}

generate();
