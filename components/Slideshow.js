import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const INTERVAL = 6500;

/**
 * Lightweight, dependency-free hero slideshow:
 * crossfade + Ken Burns, clickable progress bars, arrow controls,
 * pauses on hidden tabs and honours prefers-reduced-motion.
 * `children` render under the rotating slide eyebrow.
 */
export default function Slideshow({ slides, children }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  const go = useCallback(
    (i) => setIndex(((i % slides.length) + slides.length) % slides.length),
    [slides.length]
  );

  // Autoplay
  useEffect(() => {
    if (paused || reduced || slides.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearInterval(id);
  }, [paused, reduced, slides.length]);

  // Pause while the tab is hidden
  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const active = slides[index];

  return (
    <section
      className="noise relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-ink text-paper"
      aria-roledescription="carousel"
      aria-label="Highlights from the trail"
    >
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.title || ""}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover ${i === index && !reduced ? "kenburns" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/25" />
        </div>
      ))}

      {/* Copy slot */}
      <div className="container-x absolute inset-x-0 bottom-0 z-10 pb-28 md:pb-32">
        <div className="max-w-3xl">
          <p key={index} className="eyebrow eyebrow-light fade-up mb-5">
            {active.eyebrow}
          </p>
          {children}
        </div>
      </div>

      {/* Progress bars */}
      <div className="absolute bottom-28 right-5 z-10 flex items-center gap-3 sm:right-8 md:bottom-32 lg:right-10">
        <span className="font-display text-sm tabular-nums text-paper/70">
          <span className="text-saffron">
            {String(index + 1).padStart(2, "0")}
          </span>
          {" / "}
          {String(slides.length).padStart(2, "0")}
        </span>
        <div className="flex gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className="h-1.5 w-9 overflow-hidden rounded-full bg-white/25 transition-colors hover:bg-white/50"
            >
              <span
                className={`block h-full origin-left rounded-full bg-saffron transition-transform duration-500 ${
                  i === index ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Arrows */}
      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-paper transition-all hover:bg-white hover:text-ink md:flex lg:left-8"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-paper transition-all hover:bg-white hover:text-ink md:flex lg:right-8"
      >
        <ChevronRight size={20} />
      </button>
    </section>
  );
}
