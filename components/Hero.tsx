"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import { YouTubeIcon } from "./YouTubeIcon";
import MagneticButton from "./MagneticButton";
import { CHANNEL_URL } from "@/data/videos";

const FLOATING_MOTES = [
  { left: "12%", top: "24%", size: 6, delay: 0, dur: 6.5 },
  { left: "26%", top: "68%", size: 5, delay: 1.2, dur: 7.4 },
  { left: "48%", top: "18%", size: 4, delay: 0.6, dur: 8.1 },
  { left: "69%", top: "32%", size: 7, delay: 2.0, dur: 6.8 },
  { left: "84%", top: "58%", size: 5, delay: 0.9, dur: 7.2 },
  { left: "91%", top: "22%", size: 4, delay: 1.7, dur: 8.4 },
];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-forest-dark text-cream"
    >
      {/* Parallax Cinematic Village Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/hero-village.jpg"
          alt="Golden morning light over a Sri Lankan village road, paddy fields, coconut palms, and tiled-roof house"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Warm cinematic vignette gradients for crisp typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/70 via-forest-dark/40 to-forest-dark/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/65 via-transparent to-forest-dark/45" />
      </motion.div>

      {/* Subtle golden morning atmospheric dust particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        {FLOATING_MOTES.map((mote, i) => (
          <motion.span
            key={i}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
            }}
            animate={{
              y: [0, -24, 0],
              x: [0, i % 2 === 0 ? 10 : -10, 0],
              opacity: [0.22, 0.75, 0.22],
            }}
            transition={{
              duration: mote.dur,
              delay: mote.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-sun blur-[1px]"
          />
        ))}
      </div>

      {/* Official Channel Logo Seal (Top Right Desktop) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, rotate: -14, scale: 0.8 }}
        animate={{ opacity: 1, rotate: -4, scale: 1 }}
        transition={{ duration: 0.9, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none hidden lg:block absolute right-12 top-28 z-20 h-28 w-28 overflow-hidden rounded-full bg-black ring-2 ring-sun/75 shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
      >
        <Image
          src="/images/chalat-malli-logo.jpg"
          alt="Chalat Malli official logo seal"
          fill
          sizes="112px"
          className="object-cover scale-[1.04]"
          priority
        />
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center px-5 pt-28 pb-20 text-center sm:px-8"
      >
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-cream/25 bg-forest-dark/45 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-sun backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-terracotta animate-pulse" />
          <span>Sinhala Comedy · @chalatmalli</span>
        </motion.div>

        {/* Expressive Oversized Sinhala Hero Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="font-sinhala text-[clamp(2.85rem,8vw,6.8rem)] font-black leading-[1.1] tracking-tight text-cream drop-shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
        >
          ආයුබෝවන්{" "}
          <span className="relative inline-block text-sun">
            බොක්කලා!
            <svg
              aria-hidden="true"
              viewBox="0 0 280 22"
              fill="none"
              className="absolute -bottom-2 left-0 w-full text-terracotta"
            >
              <motion.path
                d="M4 16C74 4 198 3 276 15"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 1.1, ease: "easeOut" }}
              />
            </svg>
          </span>
        </motion.h1>

        {/* Supporting Sinhala Copy */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.76, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-2xl font-sinhala text-lg sm:text-2xl font-medium leading-relaxed text-cream/95"
        >
          ගමේ කතා, හිනා කතා... මේ තමයි චාලට් මල්ලිගේ ලෝකය!
        </motion.p>

        {/* Supporting English Copy */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.88, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 max-w-xl font-display italic text-base sm:text-lg text-cream/75"
        >
          Village stories. Unforgettable laughs. Welcome to the world of Chalat
          Malli.
        </motion.p>

        {/* Magnetic CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#videos"
            cursorLabel="WATCH"
            className="inline-flex items-center gap-2.5 rounded-full bg-terracotta px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-cream shadow-[0_14px_34px_-10px_rgba(192,13,18,0.75)] transition-colors duration-300 hover:bg-cream hover:text-forest-dark"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Watch Videos</span>
          </MagneticButton>

          <MagneticButton
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            cursorLabel="JOIN"
            className="inline-flex items-center gap-2.5 rounded-full border border-cream/40 bg-forest-dark/40 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-cream backdrop-blur-sm transition-colors duration-300 hover:border-sun hover:bg-cream hover:text-forest-dark"
          >
            <YouTubeIcon className="h-4 w-4" />
            <span>Subscribe on YouTube</span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to Meet Chalat Malli"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.35, duration: 0.6 }}
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/75 hover:text-sun transition-colors"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.26em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-9 w-6 items-center justify-center rounded-full border border-cream/35"
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.a>

      {/* Soft cream wave / paper cut transition edge into Section 02 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-20 h-12 bg-gradient-to-t from-cream/10 to-transparent"
      />
    </section>
  );
}
