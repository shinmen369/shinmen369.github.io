import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock, Mountain, Signal } from "lucide-react";

const DIFFICULTY_DOT = {
  Easy: "bg-emerald-500",
  Moderate: "bg-saffron",
  Challenging: "bg-rust",
  Strenuous: "bg-ink",
};

/**
 * Card for a trek/itinerary. `compact` renders the small variant used in
 * horizontal scroll rows.
 */
export default function TrekCard({ trek, compact = false }) {
  const { slug, frontmatter } = trek;
  const {
    title,
    excerpt,
    thumbnail,
    region,
    difficulty,
    duration,
    maxAltitude,
  } = frontmatter;

  if (compact) {
    return (
      <li className="w-[290px]">
        <Link href={`/treks/${slug}`} className="group block">
          <div className="relative h-44 overflow-hidden rounded-2xl">
            <Image
              src={thumbnail}
              alt={title}
              fill
              sizes="290px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            {region && (
              <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-ink">
                {region}
              </span>
            )}
          </div>
          <div className="mt-3.5 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold leading-snug transition-colors group-hover:text-rust">
                {title}
              </h3>
              {duration && (
                <p className="mt-1 flex items-center gap-1.5 text-xs text-stone">
                  <Clock size={13} className="text-saffron" />
                  {duration}
                </p>
              )}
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
      <Link href={`/treks/${slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={thumbnail}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
          {region && (
            <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-ink backdrop-blur-sm">
              {region}
            </span>
          )}
          {difficulty && (
            <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-ink/75 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-paper backdrop-blur-sm">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  DIFFICULTY_DOT[difficulty] || "bg-saffron"
                }`}
              />
              {difficulty}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl font-semibold leading-snug transition-colors group-hover:text-rust">
            {title}
          </h3>
          {excerpt && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone">
              {excerpt}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-sand pt-4 text-xs font-medium text-stone">
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-saffron" />
              {duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Mountain size={14} className="text-saffron" />
              {maxAltitude}
            </span>
            <span className="hidden items-center gap-1.5 sm:flex">
              <Signal size={14} className="text-saffron" />
              {difficulty}
            </span>
            <ArrowUpRight
              size={18}
              className="ml-auto text-ink transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-rust"
            />
          </div>
        </div>
      </Link>
    </article>
  );
}
