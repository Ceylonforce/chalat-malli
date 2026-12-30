"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Shuffle,
  Sparkles,
  X,
} from "lucide-react";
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

const COMIC_STICKERS = [
  "අඩෝ!",
  "ආතල්!",
  "වයිබ් එක!",
  "BAM!",
  "LEGEND!",
  "OHO!",
  "බොක්කා!",
  "PURE GOLD",
  "CLASSIC!",
  "MOOD!",
];

const LAUGH_BURSTS = ["😂", "🤣", "🔥", "අඩෝ!", "බොක්කා!", "✨"];

// Deterministic quirky tilt angle per card so hydration is 100% consistent
const TILT_PATTERN = [-4.5, 3.2, -2.5, 4.8, -3.6, 2.4, -5.0, 3.8];

interface BurstItem {
  id: number;
  text: string;
  x: number;
  rotate: number;
}

export default function PhotoGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [chaosMode, setChaosMode] = useState(false);
  const [bursts, setBursts] = useState<BurstItem[]>([]);
  const burstIdRef = useRef(0);

  const visibleImages =
    filter === "all"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.collection === filter);

  const openNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleImages.length
    );
  }, [visibleImages.length]);

  const openPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleImages.length) % visibleImages.length
    );
  }, [visibleImages.length]);

  const openRandom = useCallback(() => {
    if (visibleImages.length === 0) return;
    setDirection(1);
    setActiveIndex(Math.floor(Math.random() * visibleImages.length));
  }, [visibleImages.length]);

  const triggerLaughBurst = useCallback(() => {
    const newItems: BurstItem[] = Array.from({ length: 6 }).map((_, i) => {
      const id = ++burstIdRef.current;
      return {
        id,
        text: LAUGH_BURSTS[(id + i) % LAUGH_BURSTS.length],
        x: (Math.random() - 0.5) * 220,
        rotate: (Math.random() - 0.5) * 38,
      };
    });

    setBursts((prev) => [...prev.slice(-12), ...newItems]);
    window.setTimeout(() => {
      const ids = new Set(newItems.map((b) => b.id));
      setBursts((prev) => prev.filter((item) => !ids.has(item.id)));
    }, 1100);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") openNext();
      if (e.key === "ArrowLeft") openPrev();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, openNext, openPrev]);

  const activeImage = activeIndex !== null ? visibleImages[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-cream py-24 sm:py-32 text-charcoal"
    >
      {/* Subtle playful ambient crimson dot glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-terracotta/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-24 h-72 w-72 rounded-full bg-sun/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55 }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-[2px] w-10 bg-terracotta" />
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-earth">
                Photo Wall · Real Comedy Moments
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="font-sinhala text-4xl sm:text-5xl font-black leading-[1.15] text-forest"
            >
              ඡායාරූප{" "}
              <motion.span
                className="inline-block text-terracotta"
                whileHover={{ rotate: [-3, 5, -2, 0], scale: 1.08 }}
                transition={{ duration: 0.4 }}
              >
                එකතුව
              </motion.span>
            </motion.h2>
          </div>

          {/* Interactive Filter Tabs + Funny Controls */}
          <div className="flex flex-col gap-3 sm:items-end">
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
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
                      selected
                        ? "text-cream"
                        : "border border-forest/15 bg-cream-deep/70 text-forest hover:border-terracotta/50 hover:text-terracotta"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="galleryActiveFilter"
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 26,
                        }}
                        className="absolute inset-0 rounded-full bg-forest shadow-md"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                    <span
                      className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                        selected
                          ? "bg-terracotta text-cream"
                          : "bg-forest/10 text-earth"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setChaosMode((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] transition-all ${
                  chaosMode
                    ? "border-forest bg-terracotta text-cream shadow-[3px_3px_0_#141111]"
                    : "border-forest/20 bg-white/70 text-forest hover:border-terracotta hover:text-terracotta"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{chaosMode ? "Chaos ON!" : "Chaos Mode"}</span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92, rotate: -12 }}
                onClick={openRandom}
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white/70 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-forest transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Random Laugh</span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Playful Masonry Wall with Comic Spring Animations */}
        <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 lg:gap-5">
          {visibleImages.map((img, idx) => {
            const sticker = COMIC_STICKERS[idx % COMIC_STICKERS.length];
            const chaosTilt = TILT_PATTERN[idx % TILT_PATTERN.length];
            const hoverTilt = idx % 2 === 0 ? -2.2 : 2.2;

            return (
              <motion.button
                key={img.id}
                type="button"
                layout
                initial={{
                  opacity: 0,
                  y: 36,
                  scale: 0.84,
                  rotate: idx % 2 === 0 ? -6 : 6,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  rotate: chaosMode ? chaosTilt : 0,
                }}
                animate={{
                  rotate: chaosMode ? chaosTilt : 0,
                }}
                whileHover={{
                  scale: 1.045,
                  rotate: hoverTilt,
                  y: -6,
                  zIndex: 20,
                  transition: { type: "spring", stiffness: 320, damping: 16 },
                }}
                whileTap={{ scale: 0.96, rotate: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 18,
                  delay: (idx % 4) * 0.055,
                }}
                onClick={() => {
                  setDirection(1);
                  setActiveIndex(idx);
                }}
                data-cursor="VIEW"
                aria-label={`Open ${img.alt}`}
                className={`group relative mb-4 block w-full break-inside-avoid overflow-visible rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta lg:mb-5 ${
                  chaosMode ? "p-1.5 bg-white shadow-xl" : ""
                }`}
              >
                {/* Popping Comic Reaction Sticker on Hover */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-3 z-30 rounded-xl border-2 border-forest-dark bg-cream px-2.5 py-1 font-sinhala text-[10px] font-black uppercase tracking-wider text-terracotta shadow-[4px_4px_0_#C00D12] opacity-0 scale-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 ${
                    idx % 2 === 0
                      ? "-right-2 rotate-6 group-hover:rotate-12"
                      : "-left-2 -rotate-6 group-hover:-rotate-12"
                  }`}
                >
                  {sticker}
                </span>

                <div className="relative overflow-hidden rounded-2xl bg-cream-deep shadow-[0_12px_30px_-18px_rgba(7,6,6,0.38)] transition-shadow duration-300 group-hover:shadow-[8px_8px_0_#C00D12]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Diagonal white sheen sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[180%]"
                  />

                  {/* Expand icon */}
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-forest-dark/65 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-cream shadow-lg transition-transform duration-300 group-hover:rotate-12">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Comedy Fullscreen Lightbox with Whip-Pan Spring & Laugh Burst Button */}
      <AnimatePresence>
        {activeImage && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-forest-dark/94 p-4 sm:p-8 backdrop-blur-md"
          >
            {/* Close Button */}
            <motion.button
              type="button"
              whileHover={{ rotate: 90, scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveIndex(null)}
              aria-label="Close image viewer"
              className="absolute right-4 top-4 sm:right-6 sm:top-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-terracotta transition-colors"
            >
              <X className="h-5 w-5" />
            </motion.button>

            {/* Previous Button */}
            <motion.button
              type="button"
              whileHover={{ x: -4, scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                openPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-terracotta transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </motion.button>

            {/* Bouncy Directional Whip-Pan Image */}
            <motion.div
              key={activeImage.id}
              initial={{
                opacity: 0,
                x: direction * 90,
                scale: 0.86,
                rotate: direction * 7,
              }}
              animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
              exit={{
                opacity: 0,
                x: direction * -90,
                scale: 0.9,
                rotate: direction * -6,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[86vh] max-w-[86vw] flex-col items-center"
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={activeImage.width}
                height={activeImage.height}
                className="max-h-[76vh] w-auto rounded-2xl border-2 border-cream/25 object-contain shadow-[0_28px_90px_rgba(0,0,0,0.75)]"
                priority
              />

              {/* Bottom Bar with Counter & Laugh Burst Button */}
              <div className="relative mt-4 flex items-center gap-3">
                <span className="rounded-full border border-cream/15 bg-cream/10 px-4 py-1.5 text-xs font-bold tracking-[0.18em] uppercase text-cream/85 tabular-nums backdrop-blur-sm">
                  {activeIndex + 1} / {visibleImages.length}
                </span>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.88 }}
                  onClick={triggerLaughBurst}
                  className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-1.5 text-xs font-black uppercase tracking-[0.12em] text-cream shadow-[0_8px_24px_-6px_rgba(192,13,18,0.85)] hover:bg-cream hover:text-terracotta transition-colors"
                >
                  <span>HAHA! 😂</span>
                </motion.button>

                {/* Floating Emoji / Word Burst Confetti */}
                <AnimatePresence>
                  {bursts.map((burst) => (
                    <motion.span
                      key={burst.id}
                      initial={{
                        opacity: 1,
                        y: 0,
                        x: burst.x * 0.2,
                        scale: 0.5,
                        rotate: 0,
                      }}
                      animate={{
                        opacity: 0,
                        y: -150,
                        x: burst.x,
                        scale: 1.45,
                        rotate: burst.rotate,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.05, ease: "easeOut" }}
                      className="pointer-events-none absolute -top-4 right-4 font-sinhala text-xl font-black text-sun drop-shadow"
                    >
                      {burst.text}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Next Button */}
            <motion.button
              type="button"
              whileHover={{ x: 4, scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                openNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-terracotta transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
