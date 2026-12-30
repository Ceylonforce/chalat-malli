"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircleHeart, Sparkles } from "lucide-react";
import { PERSONALITY_TRAITS } from "@/data/videos";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const stampRotate = useTransform(scrollYProgress, [0, 1], [-12, 14]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-cream py-24 sm:py-32 lg:py-40 text-charcoal"
    >
      {/* Subtle decorative palm-leaf line graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-sun/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-terracotta/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Section Tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex items-center gap-3"
        >
          <span className="h-[2px] w-10 bg-terracotta" />
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-earth">
            02 · Meet the World
          </span>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Image Frame */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            {/* Offset warm terracotta film-poster backing */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] bg-forest/90"
            />

            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-cream-deep shadow-[0_24px_60px_-24px_rgba(7,6,6,0.45)]">
              <motion.div
                style={{ y: imgY }}
                className="relative h-[114%] w-full -top-[7%]"
              >
                <Image
                  src="/images/gallery/featured-03.jpg"
                  alt="Chalat Malli creator portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </motion.div>

              {/* Editorial caption tag */}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-forest-dark/75 px-4 py-3 text-cream backdrop-blur-md">
                <div>
                  <p className="font-sinhala text-sm font-bold text-sun">
                    චාලට් මල්ලි
                  </p>
                  <p className="text-[11px] text-cream/80">
                    Official Creator · @chalatmalli
                  </p>
                </div>
                <Sparkles className="h-4 w-4 text-sun shrink-0" />
              </div>
            </div>

            {/* Rotating floating seal badge */}
            <motion.div
              style={{ rotate: stampRotate }}
              aria-hidden="true"
              className="absolute -left-5 -top-5 hidden sm:flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-dashed border-cream/70 bg-terracotta text-cream shadow-lg"
            >
              <span className="font-sinhala text-xs font-black">හිනා</span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
                Stories
              </span>
            </motion.div>
          </motion.div>

          {/* Right Storytelling Copy */}
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-sinhala text-4xl sm:text-5xl lg:text-[3.5rem] font-black leading-[1.18] tracking-tight text-forest"
            >
              කවුද මේ <br className="hidden sm:block" />
              <span className="text-terracotta">චාලට් මල්ලි?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-7 font-sinhala text-xl sm:text-2xl font-medium leading-[1.7] text-charcoal/90"
            >
              “ගමේ ජීවිතේ පොඩි පොඩි සිදුවීම්, අපි හැමෝටම හුරුපුරුදු චරිත සහ
              හිනා වෙන්න පුළුවන් කතා එකතු කරලා ඔබ අතරට එන චාලට් මල්ලි.”
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-earth"
            >
              Short Sinhala comedy skits inspired by everyday Sri Lankan village
              life — told straight to the camera with warmth, humour, and that
              unmistakable friendly energy every viewer recognizes right away.
            </motion.p>

            {/* Playful Callout Quote Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 inline-flex items-start gap-3.5 rounded-2xl border border-earth/15 bg-cream-deep/80 p-5"
            >
              <MessageCircleHeart className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
              <div>
                <p className="font-sinhala text-base font-bold text-forest">
                  “ආයුබෝවන් බොක්කලා!”
                </p>
                <p className="mt-1 text-sm text-earth">
                  Always conversational, always close to home — like catching up
                  with a funny friend on the village verandah.
                </p>
              </div>
            </motion.div>

            {/* Personality Highlights (No Invented Stats or Bio) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {PERSONALITY_TRAITS.map((trait) => (
                <div
                  key={trait.english}
                  className="group rounded-2xl border border-forest/10 bg-white/55 px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/40 hover:bg-forest hover:text-cream"
                >
                  <p className="font-sinhala text-lg font-extrabold text-forest group-hover:text-sun transition-colors">
                    {trait.sinhala}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-earth group-hover:text-cream/80 transition-colors">
                    {trait.english}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
