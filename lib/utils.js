/** Shared helpers used by pages and scripts */

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2025-01-10" -> "Jan 10, 2025" */
export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

/** Plain-text word count -> "X min read" (≈200 wpm) */
export function readingTime(text = "") {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

/** Strip frontmatter and JSX-ish content for excerpts/search */
export function stripToPlainText(content = "") {
  return content
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*`>_\-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Absolute canonical/OG url for the current deployment */
export function absoluteUrl(path = "", siteUrl) {
  const base = (siteUrl || process.env.NEXT_PUBLIC_SITE_URL || "")
    .replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
