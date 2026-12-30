"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/gallery";

type Filter = "all" | "studio" | "moments";

const FILTER_TABS: { key: Filter; label: string; count: number }[] = [
  { key: "all", label: "All Photos", count: GALLERY_IMAGES.length },
  {
    key: "studio",
    label: "Studio Portraits",
    count: GALLERY_IMAGES.filter((img) => img.collection === "studio").length,
  },
  {
    key: "moments",
    label: "Moments & Cast",
    count: GALLERY_IMAGES.filter((img) => img.collection === "moments").length,
  },
];

export default function PhotoGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleImages =
    filter === "all"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.collection === filter);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleImages.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleImages.length) % visibleImages.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, visibleImages.length]);

  const activeImage = activeIndex !== null ? visibleImages[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-cream py-24 sm:py-32 text-charcoal"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-terracotta" />
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-earth">
                Photo Wall · Real Moments
              </span>
            </div>
            <h2 className="font-sinhala text-4xl sm:text-5xl font-black leading-[1.15] text-forest">
              ඡායාරූප <span className="text-terracotta">එකතුව</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const selected = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setFilter(tab.key);
                    setActiveIndex(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 ${
                    selected
                      ? "bg-forest text-sun shadow-md"
                      : "border border-forest/15 bg-cream-deep/70 text-forest hover:border-terracotta/50 hover:text-terracotta"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                      selected
                        ? "bg-sun/20 text-sun"
                        : "bg-forest/10 text-earth"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Natural-Aspect Masonry Wall (Displays Every Single Uploaded Image Cleanly) */}
        <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 lg:gap-5">
          {visibleImages.map((img, idx) => (
            <motion.button
              key={img.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.05 }}
              onClick={() => setActiveIndex(idx)}
              data-cursor="VIEW"
              aria-label={`Open ${img.alt}`}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-cream-deep shadow-[0_12px_30px_-18px_rgba(24,61,44,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta lg:mb-5"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-forest-dark/60 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun text-forest-dark shadow-md">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeImage && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-forest-dark/94 p-4 sm:p-8 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image viewer"
              className="absolute right-4 top-4 sm:right-6 sm:top-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-terracotta transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (activeIndex - 1 + visibleImages.length) % visibleImages.length
                );
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-sun hover:text-forest-dark transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Image Display */}
            <motion.div
              key={activeImage.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[86vh] max-w-[86vw] flex-col items-center"
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={activeImage.width}
                height={activeImage.height}
                className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
                priority
              />
              <p className="mt-3 text-xs font-semibold tracking-[0.18em] uppercase text-cream/75 tabular-nums">
                {activeIndex + 1} / {visibleImages.length}
              </p>
            </motion.div>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % visibleImages.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-sun hover:text-forest-dark transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
