"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { CHANNEL_URL, VideoItem } from "@/data/videos";

interface VideoCardProps {
  video: VideoItem;
  index: number;
  featured?: boolean;
  onSelect: (video: VideoItem) => void;
}

export default function VideoCard({
  video,
  index,
  featured = false,
  onSelect,
}: VideoCardProps) {
  const hasRealVideo = Boolean(video.youtubeId && !video.isPlaceholder);
  const thumbnailSrc =
    video.thumbnail ||
    (video.youtubeId
      ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
      : "/images/hero-village.jpg");

  const cardInner = (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: (index % 4) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      data-cursor={hasRealVideo ? "PLAY" : "YOUTUBE"}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-forest/10 bg-cream-deep/65 transition-all duration-500 hover:-translate-y-1.5 hover:border-terracotta/40 hover:shadow-[0_24px_50px_-22px_rgba(7,6,6,0.35)]"
    >
      {/* Thumbnail Viewport */}
      <div
        className={`relative w-full overflow-hidden bg-forest-dark ${
          featured ? "aspect-[16/9]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={thumbnailSrc}
          alt={video.title}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 60vw"
              : "(max-width: 1024px) 100vw, 40vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Atmospheric Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/80 via-forest-dark/20 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

        {/* Top Row Badges */}
        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full bg-forest-dark/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur-sm">
            {hasRealVideo ? "YouTube" : "Editable Slot"}
          </span>

          {video.duration ? (
            <span className="rounded-full bg-charcoal/85 px-2.5 py-1 text-[11px] font-semibold text-cream tabular-nums backdrop-blur-sm">
              {video.duration}
            </span>
          ) : !hasRealVideo ? (
            <span className="rounded-full border border-cream/25 bg-forest-dark/60 px-2.5 py-1 text-[10px] font-medium text-cream/85 backdrop-blur-sm">
              YouTube Ready
            </span>
          ) : null}
        </div>

        {/* Center YouTube Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-terracotta text-cream shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:bg-cream group-hover:text-terracotta">
            <Play className="h-6 w-6 fill-current translate-x-0.5" />
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-earth">
            {video.category}
          </p>
          <h3 className="mt-1.5 line-clamp-2 font-sinhala text-base sm:text-lg font-bold leading-snug text-forest transition-colors group-hover:text-terracotta">
            {video.title}
          </h3>
        </div>

        <div className="flex items-center justify-between border-t border-forest/10 pt-3.5 text-xs font-semibold text-earth">
          <span>
            {hasRealVideo
              ? "Click to watch episode"
              : "Watch channel on YouTube"}
          </span>
          <ArrowUpRight className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </motion.article>
  );

  if (hasRealVideo) {
    return (
      <button
        type="button"
        onClick={() => onSelect(video)}
        className="block w-full text-left h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-[1.75rem]"
      >
        {cardInner}
      </button>
    );
  }

  return (
    <a
      href={CHANNEL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full text-left h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-[1.75rem]"
    >
      {cardInner}
    </a>
  );
}
