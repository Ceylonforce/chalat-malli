"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PHRASES = [
  "ආයුබෝවන් බොක්කලා!",
  "ගමේ කතා",
  "හිනා කතා",
  "බොක්කා!",
  "චාලට් මල්ලි",
  "Village Laughs",
];

export default function Signature() {
  const sectionRef = useRef<HTMLElement>(null);
  const giantWordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current || !giantWordRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantWordRef.current,
        { scale: 0.86, rotate: -3, xPercent: -4 },
        {
          scale: 1.04,
          rotate: 2,
          xPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Signature expression"
      className="relative overflow-hidden bg-sun py-24 sm:py-32 text-forest-dark"
    >
      {/* Decorative subtle diagonal stripes / editorial border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-terracotta/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-forest/15"
      />

      {/* Top Kinetic Ticker */}
      <div className="mb-12 overflow-hidden border-y border-forest-dark/15 py-3">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {[...PHRASES, ...PHRASES, ...PHRASES].map((word, idx) => (
            <span
              key={idx}
              className="flex items-center gap-8 font-sinhala text-sm font-extrabold uppercase tracking-[0.14em] text-forest-dark/80"
            >
              <span>{word}</span>
              <span className="h-2 w-2 rounded-full bg-terracotta" />
            </span>
          ))}
        </div>
      </div>

      {/* Centerpiece Oversized "බොක්කා!" */}
      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-center px-5 text-center sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
          className="mb-4 text-xs font-extrabold uppercase tracking-[0.28em] text-forest/75"
        >
          05 · Signature Callout
        </motion.p>

        {/* Floating playful speech bubble chips */}
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, -10, 0], rotate: [-6, -3, -6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:inline-flex absolute left-10 top-6 rounded-full bg-forest px-5 py-2 font-sinhala text-sm font-bold text-sun shadow-xl"
        >
          අඩෝ!
        </motion.span>

        <motion.span
          aria-hidden="true"
          animate={{ y: [0, 12, 0], rotate: [7, 4, 7] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:inline-flex absolute right-10 bottom-10 rounded-full bg-terracotta px-5 py-2 font-sinhala text-sm font-bold text-cream shadow-xl"
        >
          කොහොමද කතාව?
        </motion.span>

        {/* GSAP Scrubbed Giant Wordmark */}
        <div
          ref={giantWordRef}
          className="will-change-transform select-none py-2 sm:py-4"
        >
          <span className="block font-sinhala text-[clamp(4.4rem,19vw,14rem)] font-black leading-[0.95] tracking-tight text-forest drop-shadow-[0_14px_0_rgba(198,107,67,0.28)]">
            බොක්කා!
          </span>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mt-6 max-w-xl font-sinhala text-lg sm:text-2xl font-bold leading-relaxed text-forest-dark/90"
        >
          එක වචනයක්. හිනා ගොඩක්. අපේ හැමෝගෙම හිතට සමීප ආමන්ත්‍රණය.
        </motion.p>

        <p className="mt-2 font-display italic text-base sm:text-lg text-forest/80">
          One familiar word that turns every viewer into a friend from the village.
        </p>
      </div>
    </section>
  );
}
