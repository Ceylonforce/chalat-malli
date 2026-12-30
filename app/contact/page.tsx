import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Promotions — Chalat Malli (චාලට් මල්ලි)",
  description:
    "Collaborate with Chalat Malli for promotional videos, brand comedy skits, and commercials. Reach out directly on WhatsApp: +94 77 118 8333.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-forest-dark text-cream">
      <Navbar />

      <main className="relative pt-32 pb-24 sm:pt-36 sm:pb-32">
        {/* Ambient crimson lighting matching logo theme */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-terracotta/20 blur-3xl" />
          <div className="absolute inset-0 film-grain opacity-70" />
        </div>

        <div className="relative z-10">
          {/* Header */}
          <div className="mx-auto max-w-6xl px-5 sm:px-8 mb-14">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-cream/20 bg-forest/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-cream/85 transition-colors hover:border-sun hover:text-sun"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back Home</span>
            </Link>

            <div className="max-w-3xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-sun" />
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-sun">
                  Business & Promotions
                </span>
              </div>

              <h1 className="font-sinhala text-[clamp(2.4rem,6vw,4.5rem)] font-black leading-[1.1] tracking-tight text-cream">
                Promotions &{" "}
                <span className="text-sun">Commercial Videos</span>
              </h1>
              <p className="mt-4 max-w-2xl font-sinhala text-base sm:text-xl leading-relaxed text-cream/80">
                ඔබේ Brand එකට හිනා පිරුණු, හිතේ රැඳෙන Promotion එකක් කරමුද?
                Reach out directly on WhatsApp to plan your next commercial or
                comedy integration with Chalat Malli.
              </p>
            </div>
          </div>

          {/* Interactive WhatsApp Form & Direct Card */}
          <ContactForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}
