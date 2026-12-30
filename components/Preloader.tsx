"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const dismiss = useCallback(() => {
    setShow(false);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const reducedTimer = window.setTimeout(dismiss, 220);
      return () => window.clearTimeout(reducedTimer);
    }

    // Lock body scroll while the intro animation plays
    document.body.style.overflow = "hidden";

    // Attempt playback explicitly for strict autoplay policies
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // Fallback if autoplay is blocked: dismiss gracefully
        window.setTimeout(dismiss, 600);
      });
    }

    // Safety fallback so a slow network can never lock the visitor out
    const safetyTimer = window.setTimeout(dismiss, 10000);

    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(safetyTimer);
    };
  }, [dismiss]);

  // Restore scroll immediately when dismissed
  useEffect(() => {
    if (!show) {
      document.body.style.overflow = "";
    }
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-label="Loading Chalat Malli portfolio"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: "-6%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-dark overflow-hidden"
        >
          {/* Single full-frame loading video — entire body from head to toe stays visible */}
          <video
            ref={videoRef}
            src="/videos/preloader.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onCanPlay={() => setVideoReady(true)}
            onEnded={dismiss}
            onError={dismiss}
            className={`h-full w-full object-contain object-center transition-opacity duration-300 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Subtle vignette so skip control & transition stay refined */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"
          />

          {/* Minimal loading indicator before first video frame paints */}
          {!videoReady && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span className="h-10 w-10 rounded-full border-2 border-sun/30 border-t-sun animate-spin" />
            </div>
          )}

          {/* Subtle Skip button for returning visitors */}
          <motion.button
            type="button"
            onClick={dismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.35 }}
            aria-label="Skip loading animation"
            className="absolute bottom-6 right-6 z-10 inline-flex items-center gap-2 rounded-full border border-cream/30 bg-forest-dark/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cream backdrop-blur-md transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream"
          >
            <span>Skip</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
