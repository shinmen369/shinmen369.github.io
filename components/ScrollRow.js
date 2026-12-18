import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Horizontal, snap-scrolling row of cards with arrow controls that
 * enable/disable based on overflow.
 */
export default function ScrollRow({ title, action, children, className = "" }) {
  const rowRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  const update = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 8);
    setAtEnd(max <= 8 || el.scrollLeft >= max - 8);
  }, []);

  useLayoutEffect(() => {
    update();
    const el = rowRef.current;
    if (!el) return;
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update, children]);

  const scrollBy = (dir) => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.85, 640), behavior: "smooth" });
  };

  return (
    <section className={className}>
      <div className="container-x mb-7 flex items-end justify-between gap-6">
        <h2 className="font-display text-2xl font-semibold md:text-3xl">
          {title}
        </h2>
        <div className="flex items-center gap-3">
          {action && (
            <Link
              href={action.href}
              className="link-arrow hidden sm:inline-flex"
            >
              {action.label}
              <ArrowRight size={16} />
            </Link>
          )}
          <div className="flex gap-2">
            <RowButton dir={-1} disabled={atStart} onClick={() => scrollBy(-1)} />
            <RowButton dir={1} disabled={atEnd} onClick={() => scrollBy(1)} />
          </div>
        </div>
      </div>

      <div className="relative">
        <ul
          ref={rowRef}
          onScroll={update}
          className="scroll-row mx-auto flex w-full max-w-7xl snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-5 sm:px-8 lg:px-10 [&>*]:shrink-0 [&>*]:snap-start"
        >
          {children}
        </ul>
      </div>
    </section>
  );
}

function RowButton({ dir, disabled, onClick }) {
  const Icon = dir === -1 ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === -1 ? "Scroll left" : "Scroll right"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-all hover:border-ink hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-30"
    >
      <Icon size={18} />
    </button>
  );
}
