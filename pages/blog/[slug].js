import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { serialize } from "next-mdx-remote/serialize";
import { MDXRemote } from "next-mdx-remote";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

// Helper: get other blogs (excluding current blog)
const getOtherBlogs = (currentSlug) => {
  const blogDir = path.join(process.cwd(), "blogs");
  return fs.readdirSync(blogDir)
    .filter(filename => filename !== `${currentSlug}.mdx` && filename !== `${currentSlug}.md`)
    .map(filename => {
      const slug = filename.replace(/\.mdx?$/, "");
      const content = fs.readFileSync(path.join(blogDir, filename), "utf-8");
      const { data, content: body } = matter(content);
      const excerpt = data.excerpt || body.split('\n').find(Boolean)?.slice(0, 100) || '';
      return {
        slug,
        title: data.title,
        thumbnail: data.thumbnail || "/images/himalayas.jpg",
        excerpt,
      };
    });
};

// Helper: get other treks (exclude current blog slug just in case)
const getOtherTreks = () => {
  const trekDir = path.join(process.cwd(), "treks");
  return fs.readdirSync(trekDir)
    .map(filename => {
      const slug = filename.replace(".mdx", "");
      const content = fs.readFileSync(path.join(trekDir, filename), "utf-8");
      const { data, content: body } = matter(content);
      const excerpt = data.excerpt || body.split('\n').find(Boolean)?.slice(0, 100) || '';
      return {
        slug,
        title: data.title,
        thumbnail: data.thumbnail || "/images/himalayas.jpg",
        excerpt,
      };
    });
};

export async function getStaticPaths() {
  const files = fs.readdirSync(path.join(process.cwd(), "blogs"));
  const paths = files.map((filename) => ({
    params: { slug: filename.replace(/\.mdx?$/, "") },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params: { slug } }) {
  const fileExt = fs.existsSync(path.join(process.cwd(), "blogs", `${slug}.mdx`)) ? "mdx" : "md";
  const filePath = path.join(process.cwd(), "blogs", `${slug}.${fileExt}`);
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data: frontmatter, content } = matter(fileContent);

  const mdxSource = await serialize(content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings],
      format: "mdx",
    },
  });

  const otherBlogs = getOtherBlogs(slug).slice(0, 10);
  const otherTreks = getOtherTreks().slice(0, 10);

  return {
    props: {
      frontmatter,
      mdxSource,
      otherBlogs,
      otherTreks,
    },
  };
}

export default function BlogPost({ frontmatter, mdxSource, otherBlogs, otherTreks }) {
  const blogScrollRef = useRef(null);
  const trekScrollRef = useRef(null);

  const scrollLeft = (ref) => {
    if (ref.current) ref.current.scrollBy({ left: -620, behavior: "smooth" });
  };

  const scrollRight = (ref) => {
    if (ref.current) ref.current.scrollBy({ left: 620, behavior: "smooth" });
  };

  return (
    <div className="bg-white text-gray-900 min-h-screen p-6 max-w-7xl mx-auto">
      <Link href="/blogs" className="text-blue-600 hover:underline mb-4 block">
        ← Back to Blogs
      </Link>

      <h1 className="text-3xl font-bold mb-2">{frontmatter.title}</h1>
      <p className="text-gray-600 text-sm mb-6">{frontmatter.date}</p>

      <div className="w-full mb-6">
        <Image
          src={frontmatter.thumbnail}
          alt={frontmatter.title}
          width={1200}
          height={500}
          className="w-full h-auto rounded shadow"
        />
      </div>

      <article className="prose prose-lg max-w-none">
        <MDXRemote {...mdxSource} />
      </article>

      {/* Other Blogs Section */}
      <section className="mt-12">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Other Blogs</h2>
          <div className="space-x-2 hidden md:block">
            <button
              onClick={() => scrollLeft(blogScrollRef)}
              className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              ◀
            </button>
            <button
              onClick={() => scrollRight(blogScrollRef)}
              className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              ▶
            </button>
          </div>
        </div>
        <div className="overflow-x-auto relative">
          <ul
            ref={blogScrollRef}
            className="flex gap-4 md:gap-6 overflow-x-scroll scrollbar-thin scrollbar-thumb-gray-400 scroll-smooth"
          >
            {otherBlogs.map(({ slug, title, thumbnail, excerpt }) => (
              <li
                key={slug}
                className="min-w-[300px] max-w-[300px] shrink-0 bg-white border rounded shadow p-3"
              >
                <Link href={`/blog/${slug}`} className="block w-full h-40 relative mb-2">
                  <Image
                    src={thumbnail}
                    alt={title}
                    fill
                    className="object-cover rounded shadow"
                  />
                </Link>
                <div>
                  <Link
                    href={`/blog/${slug}`}
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    {title}
                  </Link>
                  <p className="text-sm text-gray-600 line-clamp-3">{excerpt}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Other Treks Section */}
      <section className="mt-12">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Other Treks</h2>
          <div className="space-x-2 hidden md:block">
            <button
              onClick={() => scrollLeft(trekScrollRef)}
              className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              ◀
            </button>
            <button
              onClick={() => scrollRight(trekScrollRef)}
              className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              ▶
            </button>
          </div>
        </div>
        <div className="overflow-x-auto relative">
          <ul
            ref={trekScrollRef}
            className="flex gap-4 md:gap-6 overflow-x-scroll scrollbar-thin scrollbar-thumb-gray-400 scroll-smooth"
          >
            {otherTreks.map(({ slug, title, thumbnail, excerpt }) => (
              <li
                key={slug}
                className="min-w-[300px] max-w-[300px] shrink-0 bg-white border rounded shadow p-3"
              >
                <Link href={`/travel/${slug}`} className="block w-full h-40 relative mb-2">
                  <Image
                    src={thumbnail}
                    alt={title}
                    fill
                    className="object-cover rounded shadow"
                  />
                </Link>
                <div>
                  <Link
                    href={`/travel/${slug}`}
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    {title}
                  </Link>
                  <p className="text-sm text-gray-600 line-clamp-3">{excerpt}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
