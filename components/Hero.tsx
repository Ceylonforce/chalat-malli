"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, Play, Shuffle } from "lucide-react";
import { YouTubeIcon } from "./YouTubeIcon";
import MagneticButton from "./MagneticButton";
import { CHANNEL_URL } from "@/data/videos";

const SLIDE_DURATION_MS = 5000;

interface PortraitItem {
  id: string;
  src: string;
  alt: string;
  tag: string;
  caption: string;
  objectPosition?: string;
}

const PORTRAIT_POOL: PortraitItem[] = [
  {
    id: "m05",
    src: "/images/gallery/moment-05.jpg",
    alt: "Chalat Malli riding a flying carpet down a Sri Lankan street with a teapot",
    tag: "ZERO TRAFFIC",
    caption: "Magic Carpet!",
    objectPosition: "object-center",
  },
  {
    id: "m10",
    src: "/images/gallery/moment-10.jpg",
    alt: "Chalat Malli smiling broadly covered in soap foam wearing a white cap",
    tag: "FOAM KING",
    caption: "නාගෙන එන්නම්!",
    objectPosition: "object-top",
  },
  {
    id: "m15",
    src: "/images/gallery/moment-15.jpg",
    alt: "Chalat Malli in a blue wedding suit eating rice and curry",
    tag: "BUFFET BOSS",
    caption: "මුලින්ම බත්!",
    objectPosition: "object-top",
  },
  {
    id: "m08",
    src: "/images/gallery/moment-08.jpg",
    alt: "Chalat Malli with long hair and headband biting a stick in a funny pose",
    tag: "ACTION VIBES",
    caption: "කවුද මේ?",
    objectPosition: "object-top",
  },
  {
    id: "m13",
    src: "/images/gallery/moment-13.jpg",
    alt: "Chalat Malli posing dramatically with sunglasses on a motorbike",
    tag: "HERO ENTRY",
    caption: "TVS Boss!",
    objectPosition: "object-top",
  },
  {
    id: "m23",
    src: "/images/gallery/moment-23.jpg",
    alt: "Chalat Malli jumping in a victory pose in a suit",
    tag: "VICTORY POSE",
    caption: "අන්න ඒකයි!",
    objectPosition: "object-top",
  },
  {
    id: "f01",
    src: "/images/gallery/featured-01.jpg",
    alt: "Vibrant red studio portrait holding a golden ornament",
    tag: "RED MOOD",
    caption: "වයිබ් එක!",
    objectPosition: "object-top",
  },
  {
    id: "f04",
    src: "/images/gallery/featured-04.jpg",
    alt: "Smiling red studio portrait with a fluffy dog",
    tag: "GOOD BOY",
    caption: "බොක්කයි බල්ලයි!",
    objectPosition: "object-top",
  },
  {
    id: "m24",
    src: "/images/gallery/moment-24.jpg",
    alt: "Chalat Malli smiling and walking in a tailored blue suit",
    tag: "STYLE CHECK",
    caption: "ලස්සනයි නේ?",
    objectPosition: "object-top",
  },
  {
    id: "f02",
    src: "/images/gallery/featured-02.jpg",
    alt: "Joyful studio portrait against a bold red backdrop",
    tag: "PURE SMILE",
    caption: "හිනා කතා!",
    objectPosition: "object-top",
  },
  {
    id: "m18",
    src: "/images/gallery/moment-18.jpg",
    alt: "Warm candid indoor portrait smiling at the camera",
    tag: "CANDID",
    caption: "සුභ දවසක්!",
    objectPosition: "object-top",
  },
  {
    id: "f03",
    src: "/images/gallery/featured-03.jpg",
    alt: "Editorial portrait with dramatic studio red lighting",
    tag: "CLASSIC",
    caption: "චාලට් මල්ලි!",
    objectPosition: "object-top",
  },
];

// Group into 4 distinct sets of 3 so all 3 images change completely every 5 seconds
const PORTRAIT_SETS: [PortraitItem, PortraitItem, PortraitItem][] = [
  [PORTRAIT_POOL[0], PORTRAIT_POOL[1], PORTRAIT_POOL[2]],
  [PORTRAIT_POOL[3], PORTRAIT_POOL[4], PORTRAIT_POOL[5]],
  [PORTRAIT_POOL[6], PORTRAIT_POOL[7], PORTRAIT_POOL[8]],
  [PORTRAIT_POOL[9], PORTRAIT_POOL[10], PORTRAIT_POOL[11]],
];

const SET_PUNCHLINES = [
  {
    si: "ගමේ කතා, හිනා කතා... තුනම එක පාර!",
    en: "Three wild moods at once. New trio drops every 5 seconds.",
    pop: "BOOM! NEW TRIO",
  },
  {
    si: "බයික් එකෙන් බැස්සත් නටන්න අමතක නෑ!",
    en: "Action heroes, village legends, zero chill.",
    pop: "SWAP! 3 MORE",
  },
  {
    si: "රතු පාටයි, හිනාවයි, පොඩි ආතල් එකයි!",
    en: "Bright vibes, big smiles, and maximum comedy energy.",
    pop: "FRESH DROP!",
  },
  {
    si: "සතුටින් ඉන්න බොක්කා — ජීවිතේ ලස්සනයි!",
    en: "Always smiling, always relatable, always Chalat Malli.",
    pop: "NEXT ROUND!",
  },
];

const TICKER_ITEMS = [
  "චාලට් මල්ලි",
  "ගමේ කතා",
  "හිනා කතා",
  "3 POSES · EVERY 5 SECONDS",
  "ආයුබෝවන් බොක්කලා",
  "SINHALA COMEDY",
];

function getRandomNextSet(current: number): number {
  const options = PORTRAIT_SETS.map((_, idx) => idx).filter(
    (idx) => idx !== current
  );
  return options[Math.floor(Math.random() * options.length)];
}

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [setIndex, setSetIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  const currentTrio = PORTRAIT_SETS[setIndex];
  const currentCopy = SET_PUNCHLINES[setIndex];

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.12]);

  // Subtle 3D tilt for the entire 3-card triptych
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 140,
    damping: 22,
  });
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 140,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsPaused(false);
  };

  const shuffleAllThree = useCallback(() => {
    setSetIndex((prev) => getRandomNextSet(prev));
    setCycleKey((k) => k + 1);
  }, []);

  const goToSet = useCallback((idx: number) => {
    setSetIndex(idx);
    setCycleKey((k) => k + 1);
  }, []);

  // Automatically swap ALL 3 portraits every 5 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSetIndex((prev) => (prev + 1) % PORTRAIT_SETS.length);
      setCycleKey((k) => k + 1);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-forest-dark text-cream"
    >
      {/* Dynamic Full-Bleed Atmospheric Backdrop synced with Center Portrait */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={`bg-${currentTrio[1].id}`}
            initial={{ opacity: 0, scale: 1.14 }}
            animate={{ opacity: 0.3, scale: 1.06 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={currentTrio[1].src}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center blur-3xl saturate-150"
            />
          </motion.div>
        </AnimatePresence>

        {/* Deep obsidian + crimson radial lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(192,13,18,0.34),transparent_52%),radial-gradient(circle_at_12%_18%,rgba(225,29,37,0.16),transparent_42%),linear-gradient(180deg,rgba(7,6,6,0.92)_0%,rgba(7,6,6,0.72)_48%,rgba(7,6,6,0.96)_100%)]" />
        <div className="absolute inset-0 film-grain opacity-70" />

        {/* Subtle giant outlined display word */}
        <div className="hidden lg:flex absolute inset-x-0 top-1/2 -translate-y-1/2 justify-center overflow-hidden">
          <span
            className="select-none whitespace-nowrap font-display font-black italic text-[clamp(8rem,20vw,18rem)] leading-none tracking-tight text-transparent opacity-[0.06]"
            style={{ WebkitTextStroke: "2px #F8F6F4" }}
          >
            CHALAT MALLI
          </span>
        </div>
      </div>

      {/* Main Centered Editorial Showcase */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pt-24 pb-8 sm:px-8 lg:pt-28"
      >
        {/* Top Copy Header */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-cream/20 bg-forest-dark/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-cream/90 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
            </span>
            <span>Sinhala Comedy · @chalatmalli</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-sinhala text-[clamp(2.5rem,5.8vw,4.9rem)] font-black leading-[1.06] tracking-tight text-cream drop-shadow-[0_14px_38px_rgba(0,0,0,0.65)]"
          >
            ආයුබෝවන්{" "}
            <span className="relative inline-block text-sun">
              බොක්කලා!
              <svg
                aria-hidden="true"
                viewBox="0 0 320 22"
                fill="none"
                className="absolute -bottom-2 left-0 w-full text-terracotta"
              >
                <motion.path
                  d="M4 16C84 4 226 2 316 14"
                  stroke="currentColor"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.7, ease: "easeOut" }}
                />
              </svg>
            </span>
          </motion.h1>

          {/* Animated Subtitle Synced With Current Trio */}
          <div className="mt-5 min-h-[3.6rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${setIndex}`}
                initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(5px)" }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-sinhala text-base sm:text-xl font-bold text-cream/95">
                  {currentCopy.si}
                </p>
                <p className="mt-1 font-display italic text-sm sm:text-base text-cream/70">
                  {currentCopy.en}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ALL 3 PORTRAIT IMAGES VISIBLE SIMULTANEOUSLY — ALL 3 CHANGE EVERY 5 SECONDS */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={handlePointerLeave}
          style={{ perspective: 1600 }}
          className="relative mt-7 w-full max-w-5xl"
        >
          {/* Expanding Crimson Shockwave behind trio on every 5s change */}
          <motion.div
            key={`wave-${cycleKey}`}
            aria-hidden="true"
            initial={{ scale: 0.75, opacity: 0.65 }}
            animate={{ scale: 1.25, opacity: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none hidden md:block absolute left-1/2 top-1/2 h-[360px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sun/55"
          />

          {/* Floating Logo Seal overlapping top-left corner */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: [-6, 5, -6], y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none hidden sm:block absolute -left-5 -top-6 z-40 h-20 w-20 overflow-hidden rounded-full bg-black ring-2 ring-sun shadow-[0_14px_34px_rgba(0,0,0,0.7)]"
          >
            <Image
              src="/images/chalat-malli-logo.jpg"
              alt=""
              fill
              sizes="80px"
              className="object-cover scale-[1.04]"
              priority
            />
          </motion.div>

          {/* Popping Comic Stamp Badge on every 5s change */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`pop-${cycleKey}`}
              initial={{ opacity: 0, scale: 0.4, rotate: -16, y: 12 }}
              animate={{ opacity: 1, scale: 1, rotate: 6, y: 0 }}
              exit={{ opacity: 0, scale: 0.75, rotate: 16, y: -10 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className="pointer-events-none hidden sm:block absolute -right-4 -top-6 z-40 rounded-2xl border-2 border-forest-dark bg-cream px-4 py-1.5 text-xs font-black uppercase tracking-[0.12em] text-terracotta shadow-[6px_6px_0_#C00D12]"
            >
              {currentCopy.pop}
            </motion.div>
          </AnimatePresence>

          {/* 3-Column Simultaneous Portrait Grid with Subtle Stagger & 3D Tilt */}
          <motion.div
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: "preserve-3d",
            }}
            className="grid grid-cols-3 gap-3 sm:gap-5 lg:gap-7 items-center"
          >
            {currentTrio.map((portrait, slotIdx) => {
              const isCenter = slotIdx === 1;
              const tiltClass =
                slotIdx === 0
                  ? "-rotate-2 sm:-rotate-3 translate-y-2 sm:translate-y-4"
                  : slotIdx === 2
                    ? "rotate-2 sm:rotate-3 translate-y-2 sm:translate-y-4"
                    : "rotate-0 -translate-y-1 sm:-translate-y-3 z-20";

              return (
                <button
                  key={`slot-${slotIdx}`}
                  type="button"
                  onClick={shuffleAllThree}
                  aria-label={`${portrait.caption} — Click to swap all 3 portraits`}
                  className={`group relative w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sun rounded-[1.25rem] sm:rounded-[2rem] transition-transform duration-500 hover:scale-[1.03] hover:rotate-0 ${tiltClass}`}
                >
                  {/* Offset crimson backing on center hero frame */}
                  {isCenter && (
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute -bottom-2.5 -right-2.5 inset-0 rounded-[2rem] bg-terracotta/85"
                    />
                  )}

                  <div
                    className={`relative aspect-[3/4] w-full overflow-hidden rounded-[1.25rem] sm:rounded-[2rem] border-2 bg-forest-dark shadow-[0_26px_60px_-18px_rgba(0,0,0,0.88)] ${
                      isCenter ? "border-cream/95" : "border-cream/35"
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${setIndex}-${portrait.id}`}
                        initial={{
                          clipPath:
                            slotIdx === 1
                              ? "inset(0% 0% 100% 0%)"
                              : "inset(100% 0% 0% 0%)",
                          scale: 1.16,
                          filter: "brightness(1.2)",
                        }}
                        animate={{
                          clipPath: "inset(0% 0% 0% 0%)",
                          scale: 1,
                          filter: "brightness(1)",
                        }}
                        exit={{
                          clipPath:
                            slotIdx === 1
                              ? "inset(100% 0% 0% 0%)"
                              : "inset(0% 0% 100% 0%)",
                          scale: 0.94,
                          filter: "brightness(0.65)",
                        }}
                        transition={{
                          duration: 0.62,
                          delay: slotIdx * 0.09,
                          ease: [0.76, 0, 0.24, 1],
                        }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={portrait.src}
                          alt={portrait.alt}
                          fill
                          priority
                          sizes="(max-width: 640px) 32vw, (max-width: 1024px) 30vw, 310px"
                          className={`object-cover ${portrait.objectPosition ?? "object-top"} transition-transform duration-700 group-hover:scale-105`}
                        />

                        {/* Clean subtle bottom gradient so faces stay bright */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-forest-dark/90 via-forest-dark/30 to-transparent" />

                        {/* Card Tag + Funny Caption */}
                        <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-4 sm:bottom-4">
                          <span className="inline-block rounded-full bg-terracotta/90 px-2 py-0.5 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.16em] text-cream">
                            {portrait.tag}
                          </span>
                          <p className="mt-1 font-sinhala text-[11px] sm:text-base font-extrabold leading-tight text-cream drop-shadow">
                            {portrait.caption}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </button>
              );
            })}
          </motion.div>

          {/* 5-Second Synchronized Countdown Bar + Set Dots + Shuffle */}
          <div className="mt-7 flex flex-col items-center gap-3 sm:mt-8">
            <div className="h-[3px] w-full max-w-md overflow-hidden rounded-full bg-cream/15">
              <motion.div
                key={`bar-${cycleKey}-${isPaused ? "p" : "r"}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isPaused ? 0 : 1 }}
                transition={{
                  duration: SLIDE_DURATION_MS / 1000,
                  ease: "linear",
                }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full bg-gradient-to-r from-terracotta via-sun to-cream"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="flex items-center gap-2">
                {PORTRAIT_SETS.map((_, idx) => {
                  const isActive = idx === setIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => goToSet(idx)}
                      aria-label={`Show portrait set ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-8 bg-sun"
                          : "w-2.5 bg-cream/30 hover:bg-cream/65"
                      }`}
                    />
                  );
                })}
              </div>

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cream/60">
                {isPaused ? "Paused · Hover out to resume" : "All 3 swap every 5s"}
              </span>

              <button
                type="button"
                onClick={shuffleAllThree}
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 bg-forest-dark/70 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-cream transition-colors hover:border-sun hover:bg-terracotta"
              >
                <Shuffle className="h-3 w-3" />
                <span>Shuffle</span>
              </button>
            </div>
          </div>
        </div>

        {/* Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.5 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#videos"
            cursorLabel="WATCH"
            className="inline-flex items-center gap-2.5 rounded-full bg-terracotta px-8 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-cream shadow-[0_18px_40px_-10px_rgba(192,13,18,0.85)] transition-colors duration-300 hover:bg-cream hover:text-forest-dark"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Watch Videos</span>
          </MagneticButton>

          <MagneticButton
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            cursorLabel="JOIN"
            className="inline-flex items-center gap-2.5 rounded-full border border-cream/30 bg-forest-dark/60 px-8 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-cream backdrop-blur-sm transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-forest-dark"
          >
            <YouTubeIcon className="h-4 w-4" />
            <span>Subscribe</span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom Comedy Ticker + Scroll Cue */}
      <div className="relative z-20 border-t border-cream/10 bg-forest-dark/75 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <div className="flex-1 overflow-hidden">
            <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
              {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
                (item, idx) => (
                  <span
                    key={idx}
                    className="flex items-center gap-8 font-sinhala text-xs font-bold uppercase tracking-[0.2em] text-cream/75"
                  >
                    <span>{item}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-sun" />
                  </span>
                )
              )}
            </div>
          </div>

          <a
            href="#about"
            aria-label="Scroll to Meet Chalat Malli"
            className="hidden sm:inline-flex shrink-0 items-center gap-2 rounded-full border border-cream/20 bg-forest/70 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/85 transition-colors hover:border-sun hover:text-sun"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3 w-3 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
