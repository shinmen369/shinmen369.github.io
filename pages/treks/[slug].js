import fs from "fs";
import path from "path";
import Link from "next/link";
import Image from "next/image";
import { serialize } from "next-mdx-remote/serialize";
import { MDXRemote } from "next-mdx-remote";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import {
  ArrowLeft,
  ArrowRight,
  CalendarRange,
  Check,
  Clock,
  Gauge,
  Map,
  Mountain,
  Sun,
} from "lucide-react";
import Seo from "@/components/Seo";
import Reveal from "@/components/Reveal";
import TrekCard from "@/components/TrekCard";
import BlogCard from "@/components/BlogCard";
import ScrollRow from "@/components/ScrollRow";
import CtaBand from "@/components/CtaBand";
import { getAllBlogs, getAllTreks, getAdjacent, getTrekBySlug } from "@/lib/content";

export async function getStaticPaths() {
  const files = fs.readdirSync(path.join(process.cwd(), "treks"));
  return {
    paths: files.map((file) => ({ params: { slug: file.replace(/\.mdx?$/, "") } })),
    fallback: false,
  };
}

export async function getStaticProps({ params: { slug } }) {
  const trek = getTrekBySlug(slug);
  if (!trek) return { notFound: true };

  const mdxSource = await serialize(trek.content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings],
      format: "mdx",
    },
  });

  const allTreks = getAllTreks();
  const { prev, next } = getAdjacent(allTreks, slug);
  const blogs = getAllBlogs().map(({ content, ...p }) => p);

  return {
    props: {
      slug,
      frontmatter: trek.frontmatter,
      mdxSource,
      relatedTreks: allTreks.filter((t) => t.slug !== slug).slice(0, 6),
      relatedBlogs: blogs.slice(0, 6),
      prev,
      next,
    },
  };
}

const FACT_ICONS = {
  duration: Clock,
  difficulty: Gauge,
  maxAltitude: Mountain,
  bestSeason: Sun,
  distance: Map,
  region: CalendarRange,
};

export default function TrekPage({
  slug,
  frontmatter,
  mdxSource,
  relatedTreks,
  relatedBlogs,
  prev,
  next,
}) {
  const facts = [
    { key: "duration", label: "Duration", value: frontmatter.duration },
    { key: "difficulty", label: "Difficulty", value: frontmatter.difficulty },
    { key: "maxAltitude", label: "Max altitude", value: frontmatter.maxAltitude },
    { key: "bestSeason", label: "Best season", value: frontmatter.bestSeason },
    { key: "distance", label: "Trekking distance", value: frontmatter.distance },
    { key: "region", label: "Region", value: frontmatter.region },
  ].filter((f) => f.value);

  return (
    <>
      <Seo
        title={frontmatter.title}
        description={frontmatter.excerpt}
        path={`/treks/${slug}`}
        image={frontmatter.thumbnail}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: frontmatter.title,
          description: frontmatter.excerpt,
          touristType: "Trekkers",
        }}
      />

      {/* Hero */}
      <header className="noise relative overflow-hidden bg-ink pt-32 text-paper md:pt-40">
        <Image
          src={frontmatter.thumbnail}
          alt={frontmatter.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/55 to-ink/85"
        />

        <div className="container-x relative pb-14 md:pb-16">
          <Link
            href="/treks"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-paper/70 transition-colors hover:text-saffron"
          >
            <ArrowLeft size={16} />
            All treks
          </Link>

          <div className="flex flex-wrap gap-2.5">
            {frontmatter.region && (
              <span className="rounded-full bg-paper px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider text-ink">
                {frontmatter.region} region
              </span>
            )}
            {frontmatter.difficulty && (
              <span className="rounded-full border border-saffron/60 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider text-saffron">
                {frontmatter.difficulty}
              </span>
            )}
            {frontmatter.duration && (
              <span className="rounded-full border border-white/30 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider text-paper/85">
                {frontmatter.duration}
              </span>
            )}
          </div>

          <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
            {frontmatter.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/80 md:text-lg">
            {frontmatter.excerpt}
          </p>
        </div>
      </header>

      {/* Quick facts */}
      <section className="border-b border-sand bg-white py-8 md:py-10">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-sand bg-sand md:grid-cols-3 lg:grid-cols-6">
            {facts.map((fact) => {
              const Icon = FACT_ICONS[fact.key] || Mountain;
              return (
                <div key={fact.key} className="bg-white px-4 py-5">
                  <span className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-stone">
                    <Icon size={14} className="text-saffron" />
                    {fact.label}
                  </span>
                  <p className="mt-2 font-display text-base font-semibold leading-snug text-ink">
                    {fact.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Content + sticky sidebar */}
      <section className="container-x py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-8">
            <Reveal>
              <article className="mdx-prose">
                <MDXRemote {...mdxSource} />
              </article>
            </Reveal>

            {/* Prev / next trek */}
            <nav
              aria-label="Trek navigation"
              className="mt-14 grid gap-4 sm:grid-cols-2"
            >
              {prev ? (
                <Link
                  href={`/treks/${prev.slug}`}
                  className="group rounded-2xl border border-sand bg-white p-5 transition-all hover:-translate-y-1 hover:border-ink/25"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone">
                    <ArrowLeft size={14} className="text-saffron" />
                    Previous trek
                  </span>
                  <span className="mt-2 block font-display text-base font-semibold transition-colors group-hover:text-rust">
                    {prev.frontmatter.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  href={`/treks/${next.slug}`}
                  className="group rounded-2xl border border-sand bg-white p-5 text-right transition-all hover:-translate-y-1 hover:border-ink/25"
                >
                  <span className="flex items-center justify-end gap-2 text-xs font-semibold uppercase tracking-wider text-stone">
                    Next trek
                    <ArrowRight size={14} className="text-saffron" />
                  </span>
                  <span className="mt-2 block font-display text-base font-semibold transition-colors group-hover:text-rust">
                    {next.frontmatter.title}
                  </span>
                </Link>
              )}
            </nav>
          </div>

          {/* Sidebar */}
          <aside className="md:col-span-4">
            <div className="md:sticky md:top-28">
              {Array.isArray(frontmatter.highlights) &&
                frontmatter.highlights.length > 0 && (
                  <Reveal className="rounded-3xl border border-sand bg-white p-6">
                    <h2 className="font-display text-lg font-semibold">
                      Trail highlights
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {frontmatter.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm leading-relaxed text-stone"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-saffron/20 text-rust">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}

              <Reveal delay={100} className="mt-6 rounded-3xl bg-forest p-6 text-paper">
                <h2 className="font-display text-lg font-semibold">
                  Interested in this trek?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">
                  Ask me anything — fitness, permits, timing, porters. I answer
                  every message personally within 24 hours.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href={`/contact?trek=${encodeURIComponent(frontmatter.title)}`}
                    className="btn-primary w-full"
                  >
                    Ask about this trek
                    <ArrowRight size={15} />
                  </Link>
                  <Link href="/treks" className="btn-ghost-light w-full">
                    Compare other routes
                  </Link>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {/* Related treks */}
      {relatedTreks.length > 0 && (
        <div className="border-t border-sand bg-white py-14">
          <ScrollRow
            title="Other treks"
            action={{ href: "/treks", label: "All itineraries" }}
          >
            {relatedTreks.map((trek) => (
              <TrekCard key={trek.slug} trek={trek} compact />
            ))}
          </ScrollRow>
        </div>
      )}

      {/* Journal */}
      {relatedBlogs.length > 0 && (
        <div className="border-t border-sand py-14">
          <ScrollRow
            title="From the journal"
            action={{ href: "/blogs", label: "All stories" }}
          >
            {relatedBlogs.map((post) => (
              <BlogCard key={post.slug} post={post} compact />
            ))}
          </ScrollRow>
        </div>
      )}

      <CtaBand />
    </>
  );
}
