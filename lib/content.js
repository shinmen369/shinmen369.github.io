import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { readingTime } from "./utils";

/**
 * Build-time content readers for MDX collections.
 * Everything here runs inside getStaticProps — no fs access on the client.
 */

const BLOGS_DIR = path.join(process.cwd(), "blogs");
const TREKS_DIR = path.join(process.cwd(), "treks");

const byDateDesc = (a, b) =>
  new Date(b.frontmatter.date || 0) - new Date(a.frontmatter.date || 0);

function readCollection(dir, { includeBody = false } = {}) {
  return fs
    .readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file))
    .map((filename) => {
      const raw = fs.readFileSync(path.join(dir, filename), "utf-8");
      const { data: frontmatter, content } = matter(raw);
      return {
        slug: filename.replace(/\.mdx?$/, ""),
        frontmatter,
        ...(includeBody ? { content } : {}),
      };
    });
}

/** All treks, newest first */
export function getAllTreks() {
  return readCollection(TREKS_DIR).sort(byDateDesc);
}

/** All journal posts, newest first, with computed reading time */
export function getAllBlogs() {
  return readCollection(BLOGS_DIR, { includeBody: true })
    .map((post) => ({ ...post, readTime: readingTime(post.content) }))
    .sort(byDateDesc);
}

export function getTrekBySlug(slug) {
  const file = path.join(TREKS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data: frontmatter, content } = matter(
    fs.readFileSync(file, "utf-8")
  );
  return { slug, frontmatter, content };
}

export function getBlogBySlug(slug) {
  const file = path.join(BLOGS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data: frontmatter, content } = matter(
    fs.readFileSync(file, "utf-8")
  );
  return { slug, frontmatter, content, readTime: readingTime(content) };
}

/** Frontmatter + body of about.mdx */
export function getAbout() {
  const file = path.join(process.cwd(), "about.mdx");
  const { data: frontmatter, content } = matter(
    fs.readFileSync(file, "utf-8")
  );
  return { frontmatter, content };
}

/** Next/previous entry relative to `slug` (list order = newest first) */
export function getAdjacent(items, slug) {
  const i = items.findIndex((item) => item.slug === slug);
  if (i === -1) return { prev: null, next: null };
  return {
    prev: i > 0 ? items[i - 1] : null, // newer
    next: i < items.length - 1 ? items[i + 1] : null, // older
  };
}
