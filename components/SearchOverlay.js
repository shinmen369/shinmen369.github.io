import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import Link from "next/link";
import { CornerDownLeft, Search, X } from "lucide-react";
import searchIndex from "@/data/searchIndex.json";

const QUICK_LINKS = [
  { href: "/treks", label: "All treks" },
  { href: "/blogs", label: "Journal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Chandra" },
];

/** Command-palette style search dialog (⌘K / Ctrl+K or "/") */
export default function SearchOverlay({ open, onClose }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchIndex
      .map((item) => {
        const title = (item.title || "").toLowerCase();
        const haystack = (
          item.keywords ||
          `${item.title} ${item.excerpt || ""}`
        ).toLowerCase();
        let score = 0;
        if (title.startsWith(q)) score = 3;
        else if (title.includes(q)) score = 2;
        else if (haystack.includes(q)) score = 1;
        return { item, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((r) => r.item);
  }, [query]);

  const submit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    onClose();
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/60 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="fade-up w-full max-w-xl overflow-hidden rounded-2xl border border-sand bg-paper shadow-[0_40px_80px_-30px_rgba(18,22,15,0.6)]">
        <form onSubmit={submit} className="flex items-center gap-3 border-b border-sand px-5 py-4">
          <Search size={18} className="shrink-0 text-stone" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search treks, destinations, stories…"
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-stone/70"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-stone transition-colors hover:bg-sand hover:text-ink"
          >
            <X size={16} />
          </button>
        </form>

        <div className="max-h-[50vh] overflow-y-auto p-2">
          {query.trim() === "" && (
            <div className="p-3">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-stone">
                Quick links
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={onClose}
                    className="chip"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {query.trim() !== "" && results.length === 0 && (
            <p className="p-6 text-center text-sm text-stone">
              Nothing found for “{query.trim()}”. Try “Everest”, “Mustang” or
              “sunrise”.
            </p>
          )}

          {results.map((item) => {
            const href = `/${item.type === "blog" ? "blog" : "treks"}/${item.slug}`;
            return (
              <Link
                key={`${item.type}-${item.slug}`}
                href={href}
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-sand-100"
              >
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={item.thumbnail}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-xs uppercase tracking-wider text-stone">
                    {item.type === "blog" ? "Journal" : "Trek"}
                    {item.excerpt ? ` · ${item.excerpt.slice(0, 60)}…` : ""}
                  </span>
                </span>
                <CornerDownLeft size={15} className="shrink-0 text-stone" />
              </Link>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-sand bg-sand-100/60 px-5 py-2.5 text-[0.65rem] font-semibold uppercase tracking-widest text-stone">
          <span>Enter to see all results</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
