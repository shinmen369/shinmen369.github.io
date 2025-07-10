// pages/gallery.js
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import path from 'path';
import fs from 'fs';

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), 'data', 'gallery.json');
  const jsonData = fs.readFileSync(filePath, 'utf-8');
  const images = JSON.parse(jsonData);

  return {
    props: {
      images,
    },
  };
}

export default function Gallery({ images }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(12);

  const openModal = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeModal = useCallback(() => setIsOpen(false), []);

  const showPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : 0));
  }, []);

  const showNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, showPrev, showNext, closeModal]);

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">Photo Gallery</h1>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.slice(0, visibleCount).map(({ filename, description }, idx) => (
          <div
            key={idx}
            className="relative w-full h-64 group overflow-hidden rounded shadow-lg cursor-pointer"
            onClick={() => openModal(idx)}
          >
            <Image
              src={`/images/gallery/${filename}`}
              alt={description}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute bottom-0 bg-black/50 text-white text-sm p-2 w-full text-center">
              {description}
            </div>
          </div>
        ))}
      </div>

      {/* Show More Button */}
      {visibleCount < images.length && (
        <div className="text-center mt-8">
          <button
            onClick={() => setVisibleCount((prev) => prev + 12)}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Show More
          </button>
        </div>
      )}

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md">
          <button
            className="absolute top-4 right-4 text-white text-3xl font-bold z-50"
            onClick={closeModal}
          >
            &times;
          </button>

          {currentIndex > 0 && (
            <button
              onClick={showPrev}
              className="absolute left-4 text-white text-4xl font-bold px-3 py-2 bg-black/40 rounded-full z-50"
            >
              &#8592;
            </button>
          )}

          <div className="relative w-screen h-screen z-40">
            <Image
              src={`/images/gallery/${images[currentIndex].filename}`}
              alt={images[currentIndex].description}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
            <div className="absolute bottom-0 w-full text-center text-white text-base bg-black/60 p-4">
              {images[currentIndex].description}
            </div>
          </div>

          <button
            onClick={showNext}
            className="absolute right-4 text-white text-4xl font-bold px-3 py-2 bg-black/40 rounded-full z-50"
          >
            &#8594;
          </button>
        </div>
      )}
    </div>
  );
}
