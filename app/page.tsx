"use client";

import { MotionConfig } from "framer-motion";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ScrollRunner from "@/components/ScrollRunner";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import VideoGallery from "@/components/VideoGallery";
import Universe from "@/components/Universe";
import Signature from "@/components/Signature";
import PhotoGallery from "@/components/PhotoGallery";
import Subscribe from "@/components/Subscribe";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        {/* Subtle 35mm film grain layer across the entire experience */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[70] opacity-70"
        />

        <CustomCursor />
        <ScrollRunner />
        <Navbar />

        <main>
          <Hero />
          <About />
          <VideoGallery />
          <Universe />
          <Signature />
          <PhotoGallery />
          <Subscribe />
        </main>

        <Footer />
      </SmoothScroll>
    </MotionConfig>
  );
}
