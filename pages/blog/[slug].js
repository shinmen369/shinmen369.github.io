import fs from "fs";
import path from "path";
import Link from "next/link";
import Image from "next/image";
import { serialize } from "next-mdx-remote/serialize";
import { MDXRemote } from "next-mdx-remote";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import Seo from "@/components/Seo";
import Reveal from "@/components/Reveal";
import BlogCard from "@/components/BlogCard";
import ScrollRow from "@/components/ScrollRow";
import CtaBand from "@/components/CtaBand";
import site from "@/data/site.json";
import { getAllBlogs, getAdjacent, getBlogBySlug } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export async function getStaticPaths() {
  const files = fs.readdirSync(path.join(process.cwd(), "blogs"));
  return {
    paths: files.map((file) => ({
      params: { slug: file.replace(/\.mdx?$/, "") },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params: { slug } }) {
  const post = getBlogBySlug(slug);
  if (!post) return { notFound: true };

  const mdxSource = await serialize(post.content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings],
      format: "mdx",
    },
  });

  const all = getAllBlogs().map(({ content, ...p }) => p);
  const { prev, next } = getAdjacent(all, slug);

  return {
    props: {
      slug,
      frontmatter: post.frontmatter,
      readTime: post.readTime,
      mdxSource,
      related: all.filter((p) => p.slug !== slug).slice(0, 6),
      prev,
      next,
    },
  };
}

export default function BlogPost({
  slug,
  frontmatter,
  readTime,
  mdxSource,
  related,
  prev,
  next,
}) {
  const chipClass =
    {
      Treks: "bg-saffron text-ink",
      Culture: "bg-forest text-paper",
      Nature: "bg-emerald-700 text-paper",
      Wildlife: "bg-rust text-paper",
      "Travel Tips": "bg-ink text-paper",
    }[frontmatter.category] || "bg-ink text-paper";

  return (
    <>
      <Seo
        title={frontmatter.title}
        description={frontmatter.excerpt}
        path={`/blog/${slug}`}
        image={frontmatter.thumbnail}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: frontmatter.title,
          description: frontmatter.excerpt,
          image: frontmatter.thumbnail,
          datePublished: frontmatter.date,
          author: { "@type": "Person", name: site.name },
          publisher: { "@type": "Person", name: site.name },
        }}
      />

      <article className="pb-4">
        {/* Header */}
        <header className="noise relative overflow-hidden bg-forest pt-32 text-paper md:pt-40">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/60 to-forest"
          />
          <div className="container-x relative max-w-4xl pb-12 md:pb-16">
            <Link
              href="/blogs"
              className="mb-8 flex w-fit items-center gap-2 text-sm font-medium text-paper/70 transition-colors hover:text-saffron"
            >
              <ArrowLeft size={16} />
              Back to the journal
            </Link>

            <span
              className={`inline-block rounded-full px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider ${chipClass}`}
            >
              {frontmatter.category}
            </span>

            <h1 className="mt-5 font-display text-3xl font-semibold leading-[1.08] md:text-5xl">
              {frontmatter.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-paper/70">
              <span className="flex items-center gap-2">
                <span className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-saffron/70">
                  <Image
                    src="/images/profilepic.jpg"
                    alt={site.name}
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </span>
                {site.name}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays size={15} className="text-saffron" />
                {formatDate(frontmatter.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={15} className="text-saffron" />
                {readTime}
              </span>
            </div>
          </div>
        </header>

        {/* Hero image */}
        <div className="container-x -mt-6">
          <div className="relative aspect-[21/9] overflow-hidden rounded-3xl border border-sand shadow-[0_30px_60px_-30px_rgba(18,22,15,0.4)]">
            <Image
              src={frontmatter.thumbnail}
              alt={frontmatter.title}
              fill
              priority
              sizes="(max-width: 1280px) 92vw, 1152px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Body */}
        <div className="container-x max-w-3xl py-12 md:py-16">
          <Reveal>
            <p className="border-l-4 border-saffron pl-5 font-display text-lg italic leading-relaxed text-ink/80 md:text-xl">
              {frontmatter.excerpt}
            </p>
            <div className="mdx-prose mt-10">
              <MDXRemote {...mdxSource} />
            </div>
          </Reveal>

          {/* Author box */}
          <Reveal className="mt-14 rounded-3xl border border-sand bg-white p-7 md:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-4 ring-saffron/40">
                <Image
                  src="/images/profilepic.jpg"
                  alt={site.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
                  Written by
                </p>
                <p className="mt-1 font-display text-xl font-semibold">
                  {site.name}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-stone">
                  Government-certified trek leader with 25+ years on Nepal&rsquo;s
                  trails.
                </p>
              </div>
              <div className="flex gap-3">
                <Link href="/about" className="btn-ghost !px-5 !py-2.5 text-xs">
                  About me
                </Link>
                <Link href="/contact" className="btn-primary !px-5 !py-2.5 text-xs">
                  Trek with me
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Prev / next */}
          <nav
            aria-label="Post navigation"
            className="mt-10 grid gap-4 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/blog/${prev.slug}`}
                className="group rounded-2xl border border-sand bg-white p-5 transition-all hover:-translate-y-1 hover:border-ink/25"
              >
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone">
                  <ArrowLeft size={14} className="text-saffron" />
                  Newer story
                </span>
                <span className="mt-2 block font-display text-base font-semibold leading-snug transition-colors group-hover:text-rust">
                  {prev.frontmatter.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/blog/${next.slug}`}
                className="group rounded-2xl border border-sand bg-white p-5 text-right transition-all hover:-translate-y-1 hover:border-ink/25"
              >
                <span className="flex items-center justify-end gap-2 text-xs font-semibold uppercase tracking-wider text-stone">
                  Older story
                  <ArrowRight size={14} className="text-saffron" />
                </span>
                <span className="mt-2 block font-display text-base font-semibold leading-snug transition-colors group-hover:text-rust">
                  {next.frontmatter.title}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <div className="border-t border-sand bg-white py-14">
          <ScrollRow
            title="More from the journal"
            action={{ href: "/blogs", label: "All stories" }}
          >
            {related.map((post) => (
              <BlogCard key={post.slug} post={post} compact />
            ))}
          </ScrollRow>
        </div>
      )}

      <CtaBand />
    </>
  );
}
