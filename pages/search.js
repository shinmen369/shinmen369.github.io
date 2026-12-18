import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { Search as SearchIcon, CalendarDays } from "lucide-react";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import searchIndex from "@/data/searchIndex.json";
import { formatDate } from "@/lib/utils";

export async function getStaticProps() {
  return { props: { searchData: searchIndex } };
}

const TYPE_FILTERS = [
  { value: "all", label: "Everything" },
  { value: "blog", label: "Journal" },
  { value: "trek", label: "Treks" },
];

const SUGGESTIONS = ["Everest", "Mustang", "sunrise", "Annapurna", "wildlife", "Langtang"];

export default function SearchPage({ searchData }) {
  const router = useRouter();
  const { q } = router.query;
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");

  // Adopt the value from the URL once the router is ready
  useEffect(() => {
    if (router.isReady && typeof q === "string") setQuery(q);
  }, [router.isReady, q]);

  const submit = (e) => {
    e.preventDefault();
    const next = query.trim();
    router.replace(next ? `/search?q=${encodeURIComponent(next)}` : "/search", undefined, {
      shallow: true,
    });
  };

  const results = useMemo(() => {
    const q1 = query.trim().toLowerCase();
    if (!q1) return [];
    return searchData
      .filter((item) => type === "all" || item.type === type)
      .map((item) => {
        const title = (item.title || "").toLowerCase();
        const haystack = (
          item.keywords || `${item.title} ${item.excerpt || ""}`
        ).toLowerCase();
        let score = 0;
        if (title.startsWith(q1)) score = 3;
        else if (title.includes(q1)) score = 2;
        else if (haystack.includes(q1)) score = 1;
        return { item, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.item);
  }, [query, type, searchData]);

  return (
    <>
      <Seo
        title="Search"
        description="Search every trek itinerary and journal story on the site."
        path="/search"
      />

      <PageHeader
        eyebrow="Search"
        title="Find a trail or a story"
        description="Search itineraries, destinations and journal posts — try “Everest”, “Mustang” or “sunrise”."
      />

      <section className="container-x max-w-4xl py-14 md:py-16">
        {/* Big search field */}
        <Reveal>
          <form onSubmit={submit} className="relative">
            <SearchIcon
              size={20}
              className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-stone"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search treks, places and stories…"
              autoFocus
              className="w-full rounded-2xl border border-sand bg-white py-5 pl-14 pr-32 text-base text-ink shadow-[0_20px_40px_-30px_rgba(18,22,15,0.5)] outline-none transition-all placeholder:text-stone/70 focus:border-saffron md:text-lg"
            />
            <button
              type="submit"
              className="btn-primary absolute right-2.5 top-1/2 -translate-y-1/2 !py-2.5 text-xs"
            >
              Search
            </button>
          </form>
        </Reveal>

        {/* Type filters */}
        <Reveal delay={80} className="mt-6 flex flex-wrap items-center gap-2.5">
          {TYPE_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setType(f.value)}
              aria-pressed={type === f.value}
              className={`chip ${type === f.value ? "chip-active" : ""}`}
            >
              {f.label}
            </button>
          ))}
          {query.trim() !== "" && (
            <span className="ml-auto text-sm text-stone">
              {results.length} result{results.length === 1 ? "" : "s"}
            </span>
          )}
        </Reveal>

        {/* Idle state */}
        {query.trim() === "" && (
          <Reveal delay={140} className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone">
              Popular searches
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="chip"
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="mt-10 rounded-3xl border border-sand bg-white p-7">
              <p className="font-display text-lg font-semibold">
                Or browse directly
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/treks" className="btn-ghost !py-2.5 text-xs">
                  All treks
                </Link>
                <Link href="/blogs" className="btn-ghost !py-2.5 text-xs">
                  Journal
                </Link>
                <Link href="/gallery" className="btn-ghost !py-2.5 text-xs">
                  Gallery
                </Link>
                <Link href="/contact" className="btn-ghost !py-2.5 text-xs">
                  Ask Chandra
                </Link>
              </div>
            </div>
          </Reveal>
        )}

        {/* No results */}
        {query.trim() !== "" && results.length === 0 && (
          <Reveal delay={140} className="mt-12 rounded-3xl border border-dashed border-ink/25 bg-white/60 p-10 text-center">
            <p className="font-display text-xl font-semibold">
              Nothing on the trail for “{query.trim()}”
            </p>
            <p className="mt-2 text-sm text-stone">
              Try a broader word — a region, a mountain or a season.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {SUGGESTIONS.slice(0, 4).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="chip"
                >
                  {s}
                </button>
              ))}
            </div>
          </Reveal>
        )}

        {/* Results */}
        {results.length > 0 && (
          <div key={`${query}-${type}`} className="fade-up mt-10 grid gap-5 sm:grid-cols-2">
            {results.map((item) => {
              const href = `/${item.type === "blog" ? "blog" : "treks"}/${item.slug}`;
              return (
                <Link
                  key={`${item.type}-${item.slug}`}
                  href={href}
                  className="group flex gap-4 rounded-2xl border border-sand bg-white p-4 transition-all hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_20px_40px_-24px_rgba(18,22,15,0.35)]"
                >
                  <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={item.thumbnail}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-wider text-rust">
                      {item.type === "blog" ? "Journal" : "Trek"}
                      {item.category && (
                        <>
                          <span className="text-stone/50">·</span>
                          <span className="text-stone">{item.category}</span>
                        </>
                      )}
                    </span>
                    <span className="mt-1.5 block font-display text-base font-semibold leading-snug transition-colors group-hover:text-rust">
                      {item.title}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm text-stone">
                      {item.excerpt}
                    </span>
                    {item.date && (
                      <span className="mt-2 flex items-center gap-1.5 text-xs text-stone">
                        <CalendarDays size={12} className="text-saffron" />
                        {formatDate(item.date)}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
