import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export async function getStaticProps() {
  const trekDir = path.join(process.cwd(), "treks");
  const files = fs.readdirSync(trekDir);

  // Sort filenames descending by number in filename, fallback to lex order
  files.sort((a, b) => {
    const numA = parseInt(a.match(/\d+/)?.[0] || "0", 10);
    const numB = parseInt(b.match(/\d+/)?.[0] || "0", 10);
    return numB - numA || b.localeCompare(a);
  });

  const treks = files.map((filename) => {
    const slug = filename.replace(".mdx", "");
    const fileContent = fs.readFileSync(path.join(trekDir, filename), "utf-8");
    const { data: frontmatter } = matter(fileContent);

    return {
      slug,
      frontmatter,
    };
  });

  return {
    props: { treks },
  };
}

export default function Travels({ treks }) {
  const [visibleCount, setVisibleCount] = useState(12);

  const showMore = () => {
    setVisibleCount((prev) => Math.min(prev + 12, treks.length));
  };

  return (
    <div className="bg-white text-gray-900 min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">Travel Itineraries</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {treks.slice(0, visibleCount).map(({ slug, frontmatter }) => (
          <Link
            href={`/travel/${slug}`}
            key={slug}
            className="flex flex-col bg-gray-50 rounded-lg shadow hover:shadow-lg transition overflow-hidden"
          >
            <div className="relative h-48">
              <Image
                src={frontmatter.thumbnail}
                alt={frontmatter.title}
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="p-4">
              <h2 className="text-xl font-semibold">{frontmatter.title}</h2>
              <p className="text-sm text-gray-600 mt-1">{frontmatter.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>

      {visibleCount < treks.length && (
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
