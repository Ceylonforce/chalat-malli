"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { YouTubeIcon } from "./YouTubeIcon";
import { CHANNEL_URL, VIDEOS, VideoItem } from "@/data/videos";
import VideoCard from "./VideoCard";
import VideoModal from "./VideoModal";
import MagneticButton from "./MagneticButton";
import RedAmbientBackdrop from "./RedAmbientBackdrop";

export default function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [query, setQuery] = useState("");

  const filteredVideos = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return VIDEOS;
    return VIDEOS.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section
      id="videos"
      className="relative overflow-hidden bg-cream-deep/50 py-24 sm:py-32 text-charcoal"
    >
      <RedAmbientBackdrop variant="videos" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end mb-10">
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
                YouTube Library · {VIDEOS.length} Videos
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7 }}
              className="font-sinhala text-4xl sm:text-5xl lg:text-[3.5rem] font-black leading-[1.15] text-forest"
            >
              සියලුම වීඩියෝ
            </motion.h2>
          </div>

          {/* Live Search Input */}
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-earth" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search videos (e.g. ෆාතිමා, Trip)..."
                aria-label="Search YouTube videos"
                className="w-full rounded-full border border-forest/15 bg-cream py-3 pl-11 pr-10 text-sm text-forest placeholder:text-earth/70 shadow-sm focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-earth hover:bg-forest/10 hover:text-forest"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Result Count when Searching */}
        {query && (
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-earth">
            Showing {filteredVideos.length} of {VIDEOS.length} videos
          </p>
        )}

        {/* Responsive 3-Column Video Grid showing all YouTube videos */}
        {filteredVideos.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {filteredVideos.map((video, index) => (
              <VideoCard
                key={video.id}
                video={video}
                index={index}
                onSelect={setSelectedVideo}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-forest/10 bg-cream px-6 py-16 text-center">
            <p className="font-sinhala text-xl font-bold text-forest">
              “{query}” සඳහා වීඩියෝ හමු නොවුණා.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-full bg-terracotta px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cream hover:bg-forest transition-colors"
            >
              Show All {VIDEOS.length} Videos
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-center gap-4 text-center">
          <MagneticButton
            href={`${CHANNEL_URL}/videos`}
            target="_blank"
            rel="noopener noreferrer"
            cursorLabel="YOUTUBE"
            className="inline-flex items-center gap-3 rounded-full bg-forest px-9 py-4 font-sinhala text-base font-bold text-cream shadow-[0_18px_40px_-14px_rgba(7,6,6,0.55)] transition-colors duration-300 hover:bg-terracotta"
          >
            <YouTubeIcon className="h-5 w-5 text-sun" />
            <span>YouTube Channel එකේ තව බලන්න</span>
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
