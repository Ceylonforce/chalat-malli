"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import Image from "next/image";
import { YouTubeIcon } from "./YouTubeIcon";
import { CHANNEL_HANDLE, CHANNEL_URL } from "@/data/videos";

const subscribe = () => () => {};

export default function Footer() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-charcoal text-cream border-t border-cream/10">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          {/* Brand Identity */}
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-black ring-2 ring-sun/80 shadow-lg">
                <Image
                  src="/images/chalat-malli-logo.jpg"
                  alt="Chalat Malli official logo"
                  fill
                  sizes="56px"
                  className="object-cover scale-[1.04]"
                />
              </span>
              <div>
                <p className="font-sinhala text-2xl font-black text-cream leading-tight">
                  චාලට් මල්ලි
                </p>
                <p className="font-display italic text-sm text-cream/65">
                  Chalat Malli · Official Creator Portfolio
                </p>
              </div>
            </div>

            <p className="mt-5 font-sinhala text-base sm:text-lg font-medium text-sun">
              චාලට් මල්ලි – ගමේ කතා, හිනා කතා!
            </p>
          </div>

          {/* Right Controls */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cream transition-colors duration-300 hover:border-terracotta hover:bg-terracotta hover:text-cream"
            >
              <YouTubeIcon className="h-4 w-4" />
              <span>{CHANNEL_HANDLE}</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cream transition-colors duration-300 hover:bg-cream hover:text-forest-dark"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col gap-5 border-t border-cream/10 pt-8 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
            <p>© {year} Chalat Malli (චාලට් මල්ලි). All rights reserved.</p>
            <span className="hidden sm:inline text-cream/20">•</span>
            <p className="font-sinhala">ශ්‍රී ලාංකික ගමේ සුවඳත් එක්ක ✨</p>
          </div>

          {/* Designed & Developed by Ceylonforce */}
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-cream/55">
              Designed &amp; Developed by
            </span>
            <Image
              src="/images/ceylonforce-logo.png"
              alt="Ceylonforce"
              width={113}
              height={40}
              className="h-7 w-auto object-contain opacity-90 transition-opacity duration-300 hover:opacity-100"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
