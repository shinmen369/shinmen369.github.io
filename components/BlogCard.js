import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import { formatDate } from "@/lib/utils";

const CATEGORY_STYLE = {
  Treks: "bg-saffron text-ink",
  Culture: "bg-forest text-paper",
  Nature: "bg-emerald-700 text-paper",
  Wildlife: "bg-rust text-paper",
  "Travel Tips": "bg-ink text-paper",
};

/**
 * Card for a journal/blog post. `compact` renders the small variant used in
 * horizontal scroll rows.
 */
export default function BlogCard({ post, compact = false, priority = false }) {
  const { slug, frontmatter, readTime } = post;
  const { title, excerpt, thumbnail, date, category } = frontmatter;
  const chipClass =
    CATEGORY_STYLE[category] || "bg-ink text-paper";

  if (compact) {
    return (
      <li className="w-[290px]">
        <Link href={`/blog/${slug}`} className="group block">
          <div className="relative h-44 overflow-hidden rounded-2xl">
            <Image
              src={thumbnail}
              alt={title}
              fill
              sizes="290px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            {category && (
              <span
                className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider ${chipClass}`}
              >
                {category}
              </span>
            )}
          </div>
          <div className="mt-3.5 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold leading-snug transition-colors group-hover:text-rust">
                {title}
              </h3>
              <p className="mt-1 text-xs text-stone">{formatDate(date)}</p>
            </div>
            <ArrowUpRight
              size={18}
              className="mt-1 shrink-0 text-stone transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-rust"
            />
          </div>
        </Link>
      </li>
    );
  }

  return (
    <article className="card card-hover group h-full">
      <Link href={`/blog/${slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={thumbnail}
            alt={title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
          {category && (
            <span
              className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider ${chipClass}`}
            >
              {category}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-4 text-xs font-medium text-stone">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={14} className="text-saffron" />
              {formatDate(date)}
            </span>
            {readTime && (
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-saffron" />
                {readTime}
              </span>
            )}
          </div>

          <h3 className="mt-3 font-display text-xl font-semibold leading-snug transition-colors group-hover:text-rust">
            {title}
          </h3>
          {excerpt && (
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone">
              {excerpt}
            </p>
          )}

          <span className="link-arrow mt-auto pt-4">
            Read story
            <ArrowUpRight size={16} />
          </span>
        </div>
      </Link>
    </article>
  );
}
