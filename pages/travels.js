// pages/travels.js
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import Image from "next/image";

export async function getStaticProps() {
  const files = fs.readdirSync(path.join(process.cwd(), "treks"));

  const treks = files.map((filename) => {
    const slug = filename.replace(".mdx", ""); 
    const fileContent = fs.readFileSync(path.join("treks", filename), "utf-8");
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
  return (
    <div className="bg-white text-gray-900 min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">Trek Itineraries</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {treks.map(({ slug, frontmatter }) => (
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
    </div>
  );
}
