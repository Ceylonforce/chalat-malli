"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { YouTubeIcon } from "./YouTubeIcon";
import { CHANNEL_HANDLE, CHANNEL_URL } from "@/data/videos";
import MagneticButton from "./MagneticButton";

export default function Subscribe() {
  return (
    <section
      id="connect"
      className="relative overflow-hidden bg-forest-dark py-28 sm:py-36 lg:py-44 text-cream"
    >
      {/* Background Cinematic Dusk Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/subscribe-dusk.jpg"
          alt="Moody twilight sky over Sri Lankan paddy fields and coconut tree silhouettes"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/70 to-forest-dark/75" />
      </div>

      {/* Subtle warm radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-terracotta/20 blur-3xl"
      />

      <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-sun/40 bg-forest-dark/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-sun backdrop-blur-sm"
        >
          <YouTubeIcon className="h-4 w-4" />
          <span>06 · Join {CHANNEL_HANDLE}</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-sinhala text-[clamp(2.2rem,6vw,4.5rem)] font-black leading-[1.18] tracking-tight text-cream"
        >
          බොක්කා,{" "}
          <span className="text-sun">Subscribe</span> කරලා යමු නේද?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, delay: 0.14 }}
          className="mt-6 max-w-2xl font-sinhala text-lg sm:text-xl font-medium leading-relaxed text-cream/90"
        >
          අලුත්ම ගමේ කතා සහ හිනා පිරුණු වීඩියෝ බලන්න අපේ YouTube Channel එකත්
          එක්ක එකතු වෙන්න.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-10"
        >
          <MagneticButton
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            cursorLabel="SUBSCRIBE"
            className="group inline-flex items-center gap-3 rounded-full bg-terracotta px-10 py-5 text-sm sm:text-base font-extrabold uppercase tracking-[0.14em] text-cream shadow-[0_20px_50px_-14px_rgba(198,107,67,0.85)] transition-colors duration-300 hover:bg-sun hover:text-forest-dark"
          >
            <YouTubeIcon className="h-5 w-5" />
            <span>SUBSCRIBE ON YOUTUBE</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </motion.div>

        <p className="mt-5 text-xs font-medium tracking-[0.18em] uppercase text-cream/60">
          Official Channel · youtube.com/@chalatmalli
        </p>
      </div>
    </section>
  );
}
