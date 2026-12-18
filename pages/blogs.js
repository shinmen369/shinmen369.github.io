import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import BlogCard from "@/components/BlogCard";
import CtaBand from "@/components/CtaBand";
import { getAllBlogs } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export async function getStaticProps() {
  const posts = getAllBlogs().map(({ content, ...post }) => post); // drop bodies
  return { props: { posts } };
}

const CATEGORY_STYLE = {
  Treks: "bg-saffron text-ink",
  Culture: "bg-forest text-paper",
  Nature: "bg-emerald-700 text-paper",
  Wildlife: "bg-rust text-paper",
  "Travel Tips": "bg-ink text-paper",
};

export default function Blogs({ posts }) {
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(posts.map((p) => p.frontmatter.category).filter(Boolean))];
  const filtered =
    category === "All"
      ? posts
      : posts.filter((p) => p.frontmatter.category === category);

  const [featured, ...rest] = filtered;
  const featuredChip = featured
    ? CATEGORY_STYLE[featured.frontmatter.category] || "bg-ink text-paper"
    : "";

  return (
    <>
      <Seo
        title="Journal"
        description="Trail notes from Chandra Thakuri — stories about Himalayan treks, Nepali culture, wildlife and practical advice for walking in Nepal."
        path="/blogs"
        image="/images/ghorepani-trail.jpg"
      />

      <PageHeader
        eyebrow="The journal"
        title="Stories from the trail"
        description="Twenty-five years of notes on altitude, villages, festivals, wildlife and the small moments that never make the itinerary."
        image="/images/ghorepani-trail.jpg"
      />

      <section className="container-x py-16 md:py-20">
        {/* Category filters */}
        <Reveal className="mb-10 flex flex-wrap items-center gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`chip ${category === cat ? "chip-active" : ""}`}
            >
              {cat}
              <span className="ml-1 opacity-60">
                {cat === "All"
                  ? posts.length
                  : posts.filter((p) => p.frontmatter.category === cat).length}
              </span>
            </button>
          ))}
        </Reveal>

        {featured && (
          <Reveal className="mb-12">
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-3xl border border-sand bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_24px_48px_-24px_rgba(18,22,15,0.35)] md:grid-cols-2"
            >
              <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[340px]">
                <Image
                  src={featured.frontmatter.thumbnail}
                  alt={featured.frontmatter.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span
                  className={`absolute left-5 top-5 rounded-full px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider ${featuredChip}`}
                >
                  Featured · {featured.frontmatter.category}
                </span>
              </div>

              <div className="flex flex-col justify-center p-7 md:p-10">
                <div className="flex items-center gap-4 text-xs font-medium text-stone">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays size={14} className="text-saffron" />
                    {formatDate(featured.frontmatter.date)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} className="text-saffron" />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold leading-tight transition-colors group-hover:text-rust md:text-3xl">
                  {featured.frontmatter.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone md:text-base">
                  {featured.frontmatter.excerpt}
                </p>
                <span className="link-arrow mt-6">
                  Read story
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </Reveal>
        )}

        {/* Grid — remounts on filter change for a soft fade-in */}
        {rest.length > 0 && (
          <div key={category} className="fade-up grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <BlogCard key={post.slug} post={post} priority={i < 3} />
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <p className="py-16 text-center text-stone">
            No stories in this category yet — check back soon.
          </p>
        )}
      </section>

      <CtaBand
        eyebrow="Beyond the reading"
        title="Come walk the stories yourself"
        text="Every trail in these posts can be yours — tell me which one caught your eye."
      />
    </>
  );
}
