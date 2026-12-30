"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { YouTubeIcon } from "./YouTubeIcon";
import { CHANNEL_URL, VIDEOS, VideoItem } from "@/data/videos";
import VideoCard from "./VideoCard";
import VideoModal from "./VideoModal";
import MagneticButton from "./MagneticButton";

export default function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const allPlaceholders = VIDEOS.every((v) => v.isPlaceholder || !v.youtubeId);

  return (
    <section
      id="videos"
      className="relative overflow-hidden bg-cream-deep/50 py-24 sm:py-32 text-charcoal"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-[2px] w-10 bg-terracotta" />
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-earth">
                03 · Featured Showcase
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7 }}
              className="font-sinhala text-4xl sm:text-5xl lg:text-[3.5rem] font-black leading-[1.15] text-forest"
            >
              අලුත්ම වීඩියෝ
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="max-w-sm text-sm sm:text-base leading-relaxed text-earth"
          >
            Watch the latest village laughs directly inside our lightweight
            cinema player or explore the complete channel on YouTube.
          </motion.p>
        </div>

        {/* Transparent Editable Notice when real YouTube IDs aren't added yet */}
        {allPlaceholders && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            className="mb-8 flex items-start gap-3 rounded-2xl border border-earth/20 bg-cream px-5 py-4 text-sm text-earth"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
            <p>
              These showcase frames are ready for real YouTube video IDs in{" "}
              <code className="rounded bg-forest/8 px-1.5 py-0.5 font-mono text-xs text-forest">
                data/videos.ts
              </code>
              . Until real IDs are added, clicking any card opens the official
              Chalat Malli YouTube channel directly.
            </p>
          </motion.div>
        )}

        {/* Editorial Responsive Video Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {VIDEOS.map((video, index) => (
            <VideoCard
              key={video.id}
              video={video}
              index={index}
              featured={index === 0}
              onSelect={setSelectedVideo}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-center gap-4 text-center">
          <MagneticButton
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            cursorLabel="YOUTUBE"
            className="inline-flex items-center gap-3 rounded-full bg-forest px-9 py-4 font-sinhala text-base font-bold text-cream shadow-[0_18px_40px_-14px_rgba(24,61,44,0.55)] transition-colors duration-300 hover:bg-terracotta"
          >
            <YouTubeIcon className="h-5 w-5 text-sun" />
            <span>තව වීඩියෝ බලන්න</span>
          </MagneticButton>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-earth/80">
            youtube.com/@chalatmalli
          </p>
        </div>
      </div>

      {/* Modal Video Player */}
      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </section>
  );
}
