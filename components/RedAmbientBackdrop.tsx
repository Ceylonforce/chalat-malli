"use client";

import { motion } from "framer-motion";

interface RedAmbientBackdropProps {
  variant?: "about" | "videos" | "gallery";
}

export default function RedAmbientBackdrop({
  variant = "about",
}: RedAmbientBackdropProps) {
  const isVideos = variant === "videos";
  const isGallery = variant === "gallery";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Primary drifting warm crimson ambient light wash */}
      <motion.div
        animate={{
          x: [0, isVideos ? -48 : 48, 0],
          y: [0, 32, 0],
          scale: [0.96, 1.14, 0.96],
          opacity: [0.55, 0.9, 0.55],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute -top-28 h-[28rem] w-[28rem] rounded-full blur-[110px] ${
          isVideos ? "-left-24" : "-right-24"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(225,29,37,0.22) 0%, rgba(192,13,18,0.08) 55%, transparent 75%)",
        }}
      />

      {/* Secondary counter-drifting deep terracotta light wash */}
      <motion.div
        animate={{
          x: [0, isVideos ? 42 : -42, 0],
          y: [0, -28, 0],
          scale: [1.08, 0.94, 1.08],
          opacity: [0.5, 0.85, 0.5],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute -bottom-24 h-[26rem] w-[26rem] rounded-full blur-[105px] ${
          isVideos ? "-right-20" : "-left-20"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(192,13,18,0.2) 0%, rgba(225,29,37,0.06) 55%, transparent 75%)",
        }}
      />

      {/* Soft diagonal red light beam gently sweeping across */}
      <motion.div
        animate={{
          x: isGallery ? ["25%", "-25%", "25%"] : ["-25%", "25%", "-25%"],
          opacity: [0.25, 0.55, 0.25],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -inset-y-1/4 left-1/4 w-1/2 -rotate-12 blur-3xl"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(225,29,37,0.09) 50%, transparent 100%)",
        }}
      />
    </div>
  );
}
