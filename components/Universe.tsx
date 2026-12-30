"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { UNIVERSE_CATEGORIES } from "@/data/videos";

const ACCENT_RING = {
  terracotta: "bg-terracotta text-cream",
  sun: "bg-sun text-forest-dark",
  forest: "bg-forest text-sun",
  earth: "bg-earth text-cream",
};

export default function Universe() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = UNIVERSE_CATEGORIES[activeIndex];

  return (
    <section
      id="universe"
      className="relative overflow-hidden bg-forest py-24 sm:py-32 lg:py-36 text-cream"
    >
      {/* Ambient warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-terracotta/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-0 h-[420px] w-[420px] rounded-full bg-sun/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-14">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-sun" />
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-sun">
                04 · Thematic Universe
              </span>
            </div>
            <h2 className="font-sinhala text-3xl sm:text-5xl font-black leading-[1.18] text-cream">
              චාලට් මල්ලිගේ{" "}
              <span className="text-sun">විනෝද ලෝකය</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm sm:text-base leading-relaxed text-cream/75">
            Four storytelling moods inspired by everyday Sri Lankan village
            culture — tap any chapter to step inside.
          </p>
        </div>

        {/* Interactive Split Storytelling Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Interactive Category List */}
          <div className="flex flex-col gap-3 lg:col-span-6">
            {UNIVERSE_CATEGORIES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group relative w-full overflow-hidden rounded-3xl border p-5 sm:p-6 text-left transition-all duration-300 ${
                    isActive
                      ? "border-sun/60 bg-cream/10 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)]"
                      : "border-cream/10 bg-forest-dark/30 hover:border-cream/25 hover:bg-cream/5"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums transition-transform duration-300 ${
                          isActive
                            ? `${ACCENT_RING[item.accent]} scale-105`
                            : "bg-cream/10 text-cream/70"
                        }`}
                      >
                        {item.index}
                      </span>

                      <div>
                        <h3
                          className={`font-sinhala text-xl sm:text-2xl font-bold transition-colors ${
                            isActive ? "text-sun" : "text-cream"
                          }`}
                        >
                          {item.sinhalaTitle}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream/60">
                          {item.englishTitle}
                        </p>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.p
                              initial={{ opacity: 0, height: 0, marginTop: 0 }}
                              animate={{
                                opacity: 1,
                                height: "auto",
                                marginTop: 12,
                              }}
                              exit={{ opacity: 0, height: 0, marginTop: 0 }}
                              transition={{ duration: 0.3, ease: "easeOut" }}
                              className="overflow-hidden font-sinhala text-sm sm:text-base leading-relaxed text-cream/85"
                            >
                              {item.description}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <ArrowRight
                      className={`mt-2 h-5 w-5 shrink-0 transition-all duration-300 ${
                        isActive
                          ? "translate-x-0 text-sun opacity-100"
                          : "-translate-x-2 text-cream/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </div>
                </button>
              );
            })}

            <p className="mt-2 flex items-center gap-2 text-xs text-cream/55">
              <Compass className="h-3.5 w-3.5 text-sun/80" />
              <span>Thematic storytelling categories representing channel vibe.</span>
            </p>
          </div>

          {/* Right Crossfading Cinematic Visual Panel */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-cream/15 bg-forest-dark shadow-[0_32px_70px_-24px_rgba(0,0,0,0.6)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={active.image}
                    alt={`${active.englishTitle} — ${active.sinhalaTitle}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-forest-dark/20 to-transparent" />

                  <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-full bg-sun px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-forest-dark">
                        Chapter {active.index}
                      </span>
                      <p className="mt-2 font-sinhala text-2xl sm:text-3xl font-black text-cream">
                        {active.sinhalaTitle}
                      </p>
                      <p className="mt-1 font-display italic text-sm text-cream/80">
                        {active.moodNote}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
