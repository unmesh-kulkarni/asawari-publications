"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import PageHeader from "@/components/page-header";

const galleryImages = Array.from(
  { length: 24 },
  (_, i) => `/images/library/lib (${i + 1}).webp`
);

const navButton =
  "flex h-12 w-12 items-center justify-center rounded-full bg-paper/90 text-ink shadow-md transition-colors hover:bg-white";

export default function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const showPrev = () =>
    setSelectedIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  const showNext = () =>
    setSelectedIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));

  // Keyboard navigation and scroll lock while the lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      else if (e.key === "ArrowRight") showNext();
      else if (e.key === "ArrowLeft") showPrev();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedIndex]);

  return (
    <div>
      <PageHeader eyebrow="आमचे दालन" title="Our Gallery">
        Take a look inside the Asawari Prakashan bookstore and experience
        highlights from our events and memorable occasions.
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {galleryImages.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Open photo ${idx + 1} of ${galleryImages.length}`}
              className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-xl bg-white p-2 shadow-[0_2px_0_var(--color-line)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(31,42,68,0.15)]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-lg bg-sand">
                <Image
                  src={src}
                  alt={`Asawari Prakashan bookstore, photo ${idx + 1}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <div
            className="relative h-[85vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[selectedIndex]}
              alt={`Asawari Prakashan bookstore, photo ${selectedIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />

            <button
              type="button"
              aria-label="Close"
              onClick={() => setSelectedIndex(null)}
              className={`absolute right-2 top-2 ${navButton}`}
            >
              ✕
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={showPrev}
              className={`absolute left-2 top-1/2 -translate-y-1/2 ${navButton}`}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={showNext}
              className={`absolute right-2 top-1/2 -translate-y-1/2 ${navButton}`}
            >
              →
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-paper/90 px-4 py-1.5 text-sm font-semibold text-ink">
              {selectedIndex + 1} / {galleryImages.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
