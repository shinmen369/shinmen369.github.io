import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { serialize } from "next-mdx-remote/serialize";
import { MDXRemote } from "next-mdx-remote";
import remarkGfm from "remark-gfm";
import Image from "next/image";

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), "about.mdx"); // change extension to .mdx
  const source = fs.readFileSync(filePath, "utf8");

  const { data: frontmatter, content } = matter(source);
  const mdxSource = await serialize(content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
    },
  });

  return {
    props: {
      frontmatter,
      mdxSource,
    },
  };
}

const components = { Image };

export default function About({ frontmatter, mdxSource }) {
  return (
    <div className="bg-white text-gray-900 min-h-screen p-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">{frontmatter.title}</h1>
      <article className="prose prose-lg max-w-none">
        <MDXRemote {...mdxSource} components={components} />
      </article>
    </div>
  );
}




