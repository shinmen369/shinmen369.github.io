import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export async function getStaticProps() {
  const blogDir = path.join(process.cwd(), "blogs");
  const files = fs.readdirSync(blogDir);

  // Sort descending by number in filename, fallback to lex order
  files.sort((a, b) => {
    const numA = parseInt(a.match(/\d+/)?.[0] || "0", 10);
    const numB = parseInt(b.match(/\d+/)?.[0] || "0", 10);
    return numB - numA || b.localeCompare(a);
  });

  const posts = files.map((filename) => {
    const slug = filename.replace(".mdx", "");
    const fileContent = fs.readFileSync(path.join(blogDir, filename), "utf-8");
    const { data: frontmatter } = matter(fileContent);

    return {
      slug,
      frontmatter,
    };
  });

  return {
    props: {
      posts,
    },
  };
}

export default function Blogs({ posts }) {
  const [visibleCount, setVisibleCount] = useState(12);

  const showMore = () => {
    setVisibleCount((prev) => Math.min(prev + 12, posts.length));
  };

  return (
    <div className="bg-white text-gray-900 min-h-screen p-6">
      <h1 className="text-4xl font-extrabold mb-8 text-center">Trekking Blog</h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {posts.slice(0, visibleCount).map(({ slug, frontmatter }) => {
          const thumbnail = frontmatter.thumbnail || "/images/himalayas.jpg";

          return (
            <Link
              href={`/blog/${slug}`}
              key={slug}
              className="flex flex-col md:flex-row bg-gray-50 rounded-lg shadow hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              <div className="relative w-full h-48 md:h-auto md:w-48 flex-shrink-0">
                <Image
                  src={thumbnail}
                  alt={frontmatter.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 192px"
                  priority={false}
                />
              </div>
              <div className="p-4 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-semibold mb-2">{frontmatter.title}</h2>
                  <p className="text-sm text-gray-600 mb-3">{frontmatter.date}</p>
                  <p className="text-gray-700 line-clamp-3">{frontmatter.excerpt}</p>
                </div>
                <span className="mt-4 text-blue-600 font-semibold hover:underline">
                  Read more →
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {visibleCount < posts.length && (
        <div className="text-center mt-8">
          <button
            onClick={showMore}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Show More
          </button>
        </div>
      )}
    </div>
  );
}
