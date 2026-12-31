"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PHRASES = [
  "ආයුබෝවන් බොක්කලා!",
  "ගමේ කතා",
  "හිනා කතා",
  "බොක්ක!",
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
      className="relative overflow-hidden bg-terracotta pt-24 pb-44 sm:pt-32 sm:pb-52 text-cream"
    >
      {/* Decorative subtle top/bottom border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-forest-dark/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-forest-dark/30"
      />

      {/* Top Kinetic Ticker */}
      <div className="mb-12 overflow-hidden border-y border-cream/25 py-3">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {[...PHRASES, ...PHRASES, ...PHRASES].map((word, idx) => (
            <span
              key={idx}
              className="flex items-center gap-8 font-sinhala text-sm font-extrabold uppercase tracking-[0.14em] text-cream/95"
            >
              <span>{word}</span>
              <span className="h-2 w-2 rounded-full bg-forest-dark" />
            </span>
          ))}
        </div>
      </div>

      {/* Centerpiece Oversized "බොක්ක!" */}
      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-center px-5 py-6 text-center sm:px-8 sm:py-10">
        {/* Animated Laughing Chalat Malli Caricature — layered BEHIND the text */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: 40, scale: 0.82, rotate: -5 }}
          whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 210, damping: 18, delay: 0.08 }}
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
        >
          {/* Soft dark comic aura behind the character */}
          <motion.div
            animate={{ scale: [0.94, 1.06, 0.94], opacity: [0.3, 0.45, 0.3] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-forest-dark/45 blur-3xl"
          />

          {/* Continuous playful laughing bounce + gentle sway */}
          <motion.div
            animate={{
              y: [0, -12, 0, -6, 0],
              rotate: [-2.5, 2.5, -1.5, 2, -2.5],
              scale: [1, 1.035, 0.99, 1.02, 1],
            }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-64 sm:w-80 md:w-[24rem] lg:w-[28rem] select-none will-change-transform opacity-90"
          >
            <Image
              src="/images/chalat-caricature.png"
              alt=""
              width={640}
              height={1138}
              sizes="(max-width: 640px) 256px, (max-width: 768px) 320px, (max-width: 1024px) 384px, 448px"
              className="h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(7,6,6,0.45)]"
            />
          </motion.div>
        </motion.div>

        {/* Text Layer (shifted lower while character stays centered behind) */}
        <div className="relative z-10 flex flex-col items-center translate-y-28 sm:translate-y-36">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55 }}
            className="mb-4 text-xs font-extrabold uppercase tracking-[0.28em] text-cream/85 drop-shadow-[0_2px_8px_rgba(7,6,6,0.45)]"
          >
            05 · Signature Callout
          </motion.p>

          {/* GSAP Scrubbed Giant Wordmark */}
          <div
            ref={giantWordRef}
            className="will-change-transform select-none py-2 sm:py-4"
          >
            <span className="block font-sinhala text-[clamp(4.4rem,19vw,14rem)] font-black leading-[0.95] tracking-tight text-cream drop-shadow-[0_14px_0_rgba(7,6,6,0.45)]">
              බොක්ක!
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-6 max-w-xl font-sinhala text-lg sm:text-2xl font-bold leading-relaxed text-cream drop-shadow-[0_3px_12px_rgba(7,6,6,0.65)]"
          >
            එක වචනයක්. හිනා ගොඩක්. අපේ හැමෝගෙම හිතට සමීප ආමන්ත්‍රණය.
          </motion.p>

          <p className="mt-2 font-display italic text-base sm:text-lg text-cream/90 drop-shadow-[0_2px_10px_rgba(7,6,6,0.65)]">
            One familiar word that turns every viewer into a friend from the village.
          </p>
        </div>

        {/* Floating playful speech bubble chips */}
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, -10, 0], rotate: [-6, -3, -6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:inline-flex absolute left-10 top-6 z-10 rounded-full bg-forest-dark px-5 py-2 font-sinhala text-sm font-bold text-cream shadow-xl"
        >
          අඩෝ!
        </motion.span>

        <motion.span
          aria-hidden="true"
          animate={{ y: [0, 12, 0], rotate: [7, 4, 7] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:inline-flex absolute right-10 bottom-10 z-10 rounded-full bg-cream px-5 py-2 font-sinhala text-sm font-bold text-forest-dark shadow-xl"
        >
          කොහොමද කතාව?
        </motion.span>
      </div>
    </section>
  );
}
