"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export default function ScrollRunner() {
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const leftPct = useTransform(smoothProgress, [0, 1], ["5%", "93%"]);
  const barScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  const [direction, setDirection] = useState<1 | -1>(1);
  const lastScrollRef = useRef(0);

  useEffect(() => {
    if (reducedMotion) return;

    lastScrollRef.current = window.scrollY;

    const onScroll = () => {
      const current = window.scrollY;
      const delta = current - lastScrollRef.current;

      if (Math.abs(delta) > 1) {
        setDirection(delta > 0 ? 1 : -1);
      }

      lastScrollRef.current = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[65]"
    >
      {/* Transparent AI-cutout running Chalat Malli WebM video */}
      <motion.div
        style={{ left: leftPct }}
        className="absolute bottom-[3px] -translate-x-1/2 will-change-transform"
      >
        <motion.div
          animate={{ scaleX: direction }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          className="relative"
        >
          {/* Subtle dust puffs trailing behind feet */}
          {[0, 0.18, 0.36].map((delay, i) => (
            <motion.span
              key={i}
              animate={{
                opacity: [0.7, 0.3, 0],
                scale: [0.4, 1.3, 1.8],
                x: [-8, -24 - i * 7, -38 - i * 9],
                y: [0, -5 - i * 2, -10],
              }}
              transition={{
                duration: 0.55,
                delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute bottom-1 left-1 h-3.5 w-3.5 rounded-full bg-cream/65 blur-[1.5px]"
            />
          ))}

          {/* Real transparent VP9 alpha looping running video */}
          <video
            src="/videos/runner-transparent.webm"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="h-24 w-auto sm:h-28 lg:h-32 select-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
          />
        </motion.div>
      </motion.div>

      {/* Sleek bottom scroll progress track */}
      <div className="h-[3px] w-full bg-forest/20 backdrop-blur-xs">
        <motion.div
          style={{ scaleX: barScaleX }}
          className="h-full w-full origin-left bg-gradient-to-r from-terracotta via-sun to-forest"
        />
      </div>
    </div>
  );
}

