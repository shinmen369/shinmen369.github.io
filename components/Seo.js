import Head from "next/head";
import site from "@/data/site.json";
import { absoluteUrl } from "@/lib/utils";

const DEFAULT_IMAGE = "/images/himalayas.jpg";

/**
 * Per-page SEO tags.
 * - `title = null` renders the full site name (used on the homepage).
 * - `jsonLd` accepts a plain object which is emitted as JSON-LD.
 */
export default function Seo({
  title,
  description = site.description,
  image = DEFAULT_IMAGE,
  path = "/",
  type = "website",
  jsonLd,
}) {
  const fullTitle = title ? `${title} | ${site.name}` : site.siteName;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.siteName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </Head>
  );
}
