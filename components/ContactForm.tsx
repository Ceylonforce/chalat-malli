"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clapperboard,
  Copy,
  Megaphone,
  MessageCircle,
  Send,
  Sparkles,
  Video,
} from "lucide-react";

const WHATSAPP_NUMBER_DISPLAY = "+94 77 118 8333";
const WHATSAPP_NUMBER_RAW = "94771188333";

const COLLAB_TYPES = [
  {
    id: "brand-skit",
    label: "Brand Comedy Skit",
    desc: "Custom Sinhala comedy episode featuring your brand naturally.",
    icon: Clapperboard,
  },
  {
    id: "product-promo",
    label: "Product Promo",
    desc: "High-energy showcase built to grab attention and drive sales.",
    icon: Megaphone,
  },
  {
    id: "reels-shorts",
    label: "Reels / Shorts",
    desc: "Punchy vertical clips tailored for YouTube Shorts & social media.",
    icon: Video,
  },
  {
    id: "event-launch",
    label: "Event / Launch",
    desc: "Appearances, hype videos, and brand launch announcements.",
    icon: Sparkles,
  },
];

const BUDGET_OPTIONS = [
  "Let's discuss",
  "Starter Promo",
  "Full Comedy Episode",
  "Multi-Video Campaign",
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [collabType, setCollabType] = useState("Brand Comedy Skit");
  const [budget, setBudget] = useState("Let's discuss");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const directWaUrl = `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(
    "Hi Chalat Malli team! I'd like to discuss a promotional / commercial video collaboration."
  )}`;

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_NUMBER_DISPLAY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard errors in restricted environments
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const lines = [
      "Hi Chalat Malli team! 👋",
      "I'm interested in a promotional / commercial video collaboration.",
      "",
      `• Name: ${name.trim() || "Not provided"}`,
      `• Brand / Business: ${brand.trim() || "Not provided"}`,
      `• Video Type: ${collabType}`,
      `• Budget / Scope: ${budget}`,
      "",
      "Project Details:",
      message.trim() || "Let's discuss the details on WhatsApp!",
    ];

    const url = `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      {/* Collaboration Type Cards */}
      <div className="mb-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {COLLAB_TYPES.map((item, idx) => {
          const Icon = item.icon;
          const isSelected = collabType === item.label;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setCollabType(item.label)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 * idx }}
              className={`group rounded-3xl border p-5 text-left transition-all duration-300 ${
                isSelected
                  ? "border-sun bg-terracotta/15 shadow-[0_18px_40px_-20px_rgba(192,13,18,0.65)]"
                  : "border-cream/12 bg-forest/70 hover:border-cream/30 hover:bg-forest"
              }`}
            >
              <span
                className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
                  isSelected
                    ? "bg-terracotta text-cream"
                    : "bg-cream/10 text-sun group-hover:bg-terracotta group-hover:text-cream"
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-cream">
                {item.label}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-cream/70">
                {item.desc}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Main Split Layout: Direct WhatsApp Card + Inquiry Form */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left — Direct WhatsApp Card */}
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="relative overflow-hidden rounded-[2rem] border border-cream/15 bg-gradient-to-br from-forest via-forest-dark to-forest-dark p-7 sm:p-9 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.8)] lg:col-span-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-terracotta/25 blur-3xl"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-terracotta/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-sun ring-1 ring-sun/35">
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Direct WhatsApp</span>
            </span>

            <h2 className="mt-5 font-sinhala text-2xl sm:text-3xl font-black leading-snug text-cream">
              වැඩේ කතා කරගන්න WhatsApp එකට එන්න!
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-cream/72">
              Fastest way to book Chalat Malli for commercials, brand comedy
              skits, product promotions, and social campaigns.
            </p>

            {/* Phone Number Highlight Box */}
            <div className="mt-7 rounded-2xl border border-cream/15 bg-black/40 p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cream/55">
                Official Business WhatsApp
              </p>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 block font-display text-2xl sm:text-3xl font-bold tracking-tight text-cream hover:text-sun transition-colors"
              >
                {WHATSAPP_NUMBER_DISPLAY}
              </a>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-cream shadow-[0_12px_30px_-10px_rgba(192,13,18,0.85)] transition-colors hover:bg-cream hover:text-forest-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyNumber}
                  aria-label="Copy WhatsApp number"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-cream/25 bg-cream/5 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:border-cream hover:bg-cream hover:text-forest-dark"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-7 space-y-2.5 border-t border-cream/10 pt-5 text-xs text-cream/65">
              <p>• Sinhala & English briefs welcome</p>
              <p>• Ideal for Sri Lankan & global brands</p>
              <p>• Quick direct reply via WhatsApp</p>
            </div>
          </div>
        </motion.aside>

        {/* Right — WhatsApp Pre-filled Promo Inquiry Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="rounded-[2rem] border border-forest/10 bg-cream p-7 sm:p-9 text-charcoal shadow-[0_28px_70px_-24px_rgba(0,0,0,0.45)] lg:col-span-7"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta">
            Promo Inquiry Builder
          </p>
          <h2 className="mt-2 font-sinhala text-2xl sm:text-3xl font-black text-forest">
            Tell Us About Your Campaign
          </h2>
          <p className="mt-1.5 text-sm text-earth">
            Fill out the quick details below and we&apos;ll open WhatsApp with your
            message ready to send.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-forest"
              >
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Kasun Perera"
                className="w-full rounded-2xl border border-forest/15 bg-cream-deep/60 px-4 py-3 text-sm text-forest placeholder:text-earth/60 focus:border-terracotta focus:bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/25"
              />
            </div>

            <div>
              <label
                htmlFor="contact-brand"
                className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-forest"
              >
                Brand / Company *
              </label>
              <input
                id="contact-brand"
                type="text"
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. Lanka Foods"
                className="w-full rounded-2xl border border-forest/15 bg-cream-deep/60 px-4 py-3 text-sm text-forest placeholder:text-earth/60 focus:border-terracotta focus:bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/25"
              />
            </div>
          </div>

          <div className="mt-5">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-forest">
              Campaign Scope
            </span>
            <div className="flex flex-wrap gap-2">
              {BUDGET_OPTIONS.map((option) => {
                const active = budget === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setBudget(option)}
                    className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                      active
                        ? "border-terracotta bg-terracotta text-cream"
                        : "border-forest/15 bg-cream-deep/50 text-forest hover:border-terracotta/50"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-forest"
            >
              Project Details / Idea
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your product, target timeline, or comedy idea (Sinhala or English)..."
              className="w-full resize-none rounded-2xl border border-forest/15 bg-cream-deep/60 px-4 py-3 text-sm text-forest placeholder:text-earth/60 focus:border-terracotta focus:bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/25"
            />
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-terracotta px-8 py-4 text-sm font-extrabold uppercase tracking-[0.14em] text-cream shadow-[0_18px_40px_-14px_rgba(192,13,18,0.85)] transition-colors duration-300 hover:bg-forest"
          >
            <Send className="h-4 w-4" />
            <span>Send Inquiry via WhatsApp</span>
          </button>

          <p className="mt-3 text-center text-xs text-earth">
            Opens WhatsApp directly to {WHATSAPP_NUMBER_DISPLAY} with your
            details pre-filled.
          </p>
        </motion.form>
      </div>
    </div>
  );
}
