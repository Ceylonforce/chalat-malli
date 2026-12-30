"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { YouTubeIcon } from "./YouTubeIcon";
import { CHANNEL_URL } from "@/data/videos";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Videos", href: "/#videos" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6"
      >
        <nav
          aria-label="Primary navigation"
          className={`flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
            scrolled
              ? "bg-cream/90 text-forest shadow-[0_12px_40px_-14px_rgba(7,6,6,0.28)] ring-1 ring-forest/10 backdrop-blur-md"
              : "bg-forest-dark/25 text-cream ring-1 ring-cream/15 backdrop-blur-sm"
          }`}
        >
          {/* Brand Mark */}
          <Link
            href="/#home"
            className="flex items-center gap-2.5 group"
            aria-label="Chalat Malli Home"
          >
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-sun/80 shadow-sm transition-transform duration-300 group-hover:scale-105 bg-black">
              <Image
                src="/images/chalat-malli-logo.jpg"
                alt="Chalat Malli official logo"
                fill
                sizes="40px"
                className="object-cover scale-[1.04]"
                priority
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-sinhala text-sm font-bold tracking-tight">
                චාලට් මල්ලි
              </span>
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                  scrolled ? "text-earth" : "text-cream/75"
                }`}
              >
                Chalat Malli
              </span>
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    scrolled
                      ? "text-forest/85 hover:bg-forest/8 hover:text-forest"
                      : "text-cream/85 hover:bg-cream/12 hover:text-cream"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 ${
                scrolled
                  ? "bg-terracotta text-cream hover:bg-forest"
                  : "bg-terracotta text-cream hover:bg-cream hover:text-forest-dark"
              }`}
            >
              <YouTubeIcon className="h-4 w-4" />
              <span>Subscribe</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              scrolled
                ? "bg-forest/10 text-forest hover:bg-forest/15"
                : "bg-cream/15 text-cream hover:bg-cream/25"
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-forest-dark/95 text-cream backdrop-blur-lg md:hidden flex flex-col justify-between p-8 pt-28"
          >
            <ul className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-4xl italic text-cream hover:text-sun transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="border-t border-cream/15 pt-6 flex flex-col gap-4">
              <p className="font-sinhala text-base text-sun">
                ආයුබෝවන් බොක්කලා!
              </p>
              <a
                href={CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-cream"
              >
                <YouTubeIcon className="h-5 w-5" />
                <span>Subscribe on YouTube</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
