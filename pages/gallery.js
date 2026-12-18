import fs from "fs";
import path from "path";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Seo from "@/components/Seo";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

const PAGE_SIZE = 12;

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), "data", "gallery.json");
  const images = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  return { props: { images } };
}

// Deterministic crop variety so the masonry feels organic
const ASPECTS = ["aspect-[4/3]", "aspect-[3/4]", "aspect-square", "aspect-[4/3]", "aspect-[5/4]"];

export default function Gallery({ images }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const visible = images.slice(0, visibleCount);

  const openModal = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };
  const closeModal = useCallback(() => setIsOpen(false), []);
  const showPrev = useCallback(
    () => setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1)),
    [images.length]
  );
  const showNext = useCallback(
    () => setCurrentIndex((prev) => (prev + 1) % images.length),
    [images.length]
  );

  // Keyboard + scroll lock while open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "Escape") closeModal();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, showPrev, showNext, closeModal]);

  // Basic swipe support
  const touchX = useRef(0);
  const onTouchStart = (e) => {
    touchX.current = e.changedTouches[0].clientX;
  };
  const onTouchEnd = (e) => {
    const delta = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(delta) > 50) (delta > 0 ? showPrev : showNext)();
  };

  const current = images[currentIndex];

  return (
    <>
      <Seo
        title="Gallery"
        description="Photographs from the Himalayan trails, temples, wildlife and villages of Nepal — and a few roads further afield."
        path="/gallery"
        image="/images/gallery/himalayas.jpg"
      />

      <PageHeader
        eyebrow="Through the lens"
        title="Moments along the way"
        description="Sunrises over eight-thousanders, temple courtyards, jungle elephants and quiet village evenings — photographed on the trail."
        image="/images/gallery/himalayas.jpg"
      />

      <section className="container-x py-14 md:py-20">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {visible.map((photo, idx) => (
            <Reveal key={photo.filename} delay={(idx % 3) * 70} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={() => openModal(idx)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-sand text-left"
                aria-label={`View photo: ${photo.description}`}
              >
                <div className={`relative w-full ${ASPECTS[idx % ASPECTS.length]}`}>
                  <Image
                    src={`/images/gallery/${photo.filename}`}
                    alt={photo.description}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 via-ink/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-sm font-medium text-paper">
                    {photo.description}
                  </span>
                </span>
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="text-lg leading-none">+</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {visibleCount < images.length && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="btn-ghost"
            >
              Load more photos ({images.length - visibleCount} left)
            </button>
          </div>
        )}
      </section>

      {/* Lightbox */}
      {isOpen && current && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close viewer"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-paper transition-colors hover:bg-white hover:text-ink"
          >
            <X size={20} />
          </button>

          <span className="absolute left-5 top-5 z-10 font-display text-sm tabular-nums text-paper/70">
            <span className="text-saffron">
              {String(currentIndex + 1).padStart(2, "0")}
            </span>{" "}
            / {String(images.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous photo"
            className="absolute left-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-paper transition-all hover:bg-white hover:text-ink md:left-6"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next photo"
            className="absolute right-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-paper transition-all hover:bg-white hover:text-ink md:right-6"
          >
            <ChevronRight size={22} />
          </button>

          <div className="fade-up flex max-h-full w-full max-w-5xl flex-col items-center px-4 md:px-20">
            <div className="relative max-h-[75vh] w-full">
              <Image
                src={`/images/gallery/${current.filename}`}
                alt={current.description}
                width={1600}
                height={1100}
                priority
                sizes="90vw"
                className="mx-auto h-auto max-h-[75vh] w-auto rounded-xl object-contain"
              />
            </div>
            <p className="mt-4 text-center text-sm text-paper/80 md:text-base">
              {current.description}
            </p>
            <p className="mt-1 text-center text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-paper/40">
              Use ← → keys or swipe
            </p>
          </div>
        </div>
      )}
    </>
  );
}
