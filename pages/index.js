import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Slideshow from "../components/Slideshow";
import Link from "next/link";
import Image from "next/image";

const getBlogPreviews = () => {
  const blogDir = path.join(process.cwd(), "blogs");
  const files = fs.readdirSync(blogDir).slice(0, 3);

  return files.map((filename) => {
    const fullPath = path.join(blogDir, filename);
    const fileContents = fs.readFileSync(fullPath, "utf-8");
    const { data } = matter(fileContents);

    return {
      title: data.title,
      date: data.date,
      thumbnail: data.thumbnail || "/images/himalayas.jpg",
      slug: filename.replace(".mdx", ""),
    };
  });
};

const getTrekPreviews = () => {
  const trekDir = path.join(process.cwd(), "treks");
  const files = fs.readdirSync(trekDir).slice(0, 3);

  return files.map((filename) => {
    const fullPath = path.join(trekDir, filename);
    const fileContents = fs.readFileSync(fullPath, "utf-8");
    const { data } = matter(fileContents);

    return {
      slug: filename.replace(".mdx", ""),
      frontmatter: {
        title: data.title,
        thumbnail: data.thumbnail || "/images/himalayas.jpg",
        excerpt: data.excerpt || "",
      },
    };
  });
};

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), "about.mdx");
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data: aboutMeFrontmatter } = matter(fileContent);

  const blogPreviews = getBlogPreviews();
  const treks = getTrekPreviews();

  return {
    props: {
      aboutMeFrontmatter,
      blogPreviews,
      treks,
    },
  };
}

export default function Home({ aboutMeFrontmatter, blogPreviews, treks }) {
  return (
    <div className="bg-white text-gray-900">
      <Slideshow />

      {/* About Me Box */}
      <section className="max-w-5xl mx-auto mt-12 px-4">
        <h2 className="text-3xl font-bold mb-6 text-center">About Me</h2>
        <Link
          href="/about"
          className="group flex flex-col md:flex-row gap-6 items-center border rounded-lg p-4 shadow hover:shadow-md transition"
        >
          {/* Image Left */}
          <div className="relative w-48 h-48 flex-shrink-0 rounded overflow-hidden border border-gray-200">
            <Image
              src={aboutMeFrontmatter.thumbnail}
              alt={aboutMeFrontmatter.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 192px"
            />
          </div>

          {/* Text Right */}
          <div className="text-lg text-left md:flex-1">
            <p className="text-gray-700 text-base leading-relaxed">
              {aboutMeFrontmatter.excerpt}
            </p>
            <span className="text-blue-600 hover:underline font-semibold mt-4 inline-block">
              Read more →
            </span>
          </div>
        </Link>
      </section>

      {/* Latest Blogs */}
      <section className="max-w-6xl mx-auto mt-16 px-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Latest Blogs</h2>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {blogPreviews.map((blog, i) => (
            <Link
              href={`/blog/${blog.slug}`}
              key={i}
              className="block border rounded-lg overflow-hidden shadow hover:shadow-md transition"
            >
              <div className="relative w-full h-48">
                <Image
                  src={blog.thumbnail}
                  alt={blog.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority={i === 0}
                />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
                <p className="text-sm text-gray-600">{blog.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Treks */}
      <section className="max-w-6xl mx-auto mt-16 px-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Featured Treks</h2>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {treks.map((trek, i) => (
            <Link
              href={`/travel/${trek.slug}`}
              key={i}
              className="block border rounded-lg overflow-hidden shadow hover:shadow-md transition"
            >
              <div className="relative w-full h-48">
                <Image
                  src={trek.frontmatter.thumbnail}
                  alt={trek.frontmatter.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">
                  {trek.frontmatter.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {trek.frontmatter.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
