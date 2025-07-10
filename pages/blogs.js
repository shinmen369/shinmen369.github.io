import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import Image from "next/image";

export async function getStaticProps() {
  const files = fs.readdirSync(path.join(process.cwd(), "blogs"));

  const posts = files.map((filename) => {
    const slug = filename.replace(".mdx", "");
    const fileContent = fs.readFileSync(path.join("blogs", filename), "utf-8");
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
  return (
    <div className="bg-white text-gray-900 min-h-screen p-6">
      <h1 className="text-4xl font-extrabold mb-8 text-center">Trekking Blog</h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {posts.map(({ slug, frontmatter }) => {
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
    </div>
  );
}
