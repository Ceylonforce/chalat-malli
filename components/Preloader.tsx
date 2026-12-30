"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = window.setTimeout(
      () => setShow(false),
      prefersReduced ? 200 : 1250
    );

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-label="Loading Chalat Malli portfolio"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest-dark text-cream overflow-hidden"
        >
          {/* Subtle decorative rings */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.14 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full border border-sun"
          />

          <div className="relative flex flex-col items-center text-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.78, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-6 h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-full bg-black ring-2 ring-sun/70 shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
            >
              <Image
                src="/images/chalat-malli-logo.jpg"
                alt="Chalat Malli official logo"
                fill
                sizes="112px"
                className="object-cover scale-[1.04]"
                priority
              />
            </motion.div>

            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mb-3 text-[11px] font-semibold tracking-[0.28em] uppercase text-sun"
            >
              Official Creator World
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-sinhala text-4xl sm:text-6xl font-extrabold tracking-tight text-cream"
            >
              චාලට් මල්ලි
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-2 font-display italic text-lg text-cream/80"
            >
              Chalat Malli
            </motion.p>

            {/* Cinema loading bar */}
            <div className="mt-8 h-[2px] w-44 overflow-hidden rounded-full bg-cream/15">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-terracotta via-sun to-cream"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
