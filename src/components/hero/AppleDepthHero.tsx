"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";
import { NameTypography } from "./NameTypography";
import { ForegroundPortrait } from "./ForegroundPortrait";

interface AppleDepthHeroProps {
  data: PortfolioData["personal"];
}

export const AppleDepthHero: React.FC<AppleDepthHeroProps> = ({ data }) => {
  const containerRef = useRef<HTMLElement>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Scroll animations for cinematic transition out of Hero
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.4, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  // Handle subtle mouse parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to -1..1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMouseOffset({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToNext = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-[100dvh] min-h-[700px] overflow-hidden bg-[#08090b] flex flex-col justify-between"
      style={{ isolation: "isolate" }}
    >
      {/* ================================================================= */}
      {/* LAYER 1: AMBIENT CINEMATIC BACKGROUND */}
      {/* ================================================================= */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
        style={{
          transform: `translate3d(${mouseOffset.x * 10}px, ${
            mouseOffset.y * 8
          }px, 0px)`,
          transition: "transform 0.2s cubic-bezier(0.2, 0, 0.2, 1)",
        }}
      >
        {/* Subtle radial glow centered behind typography */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] max-w-[900px] h-[70vw] max-h-[900px] bg-gradient-to-tr from-accent-blue/10 via-slate-800/20 to-accent-violet/10 rounded-full blur-[120px] pointer-events-none" />

        {/* Top subtle vignette */}
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />

        {/* Bottom fade into the About section */}
        <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-[#08090b] via-[#08090b]/80 to-transparent pointer-events-none z-30" />
      </div>

      {/* ================================================================= */}
      {/* LAYER 2: THE NAME TYPOGRAPHY (Behind portrait, z-10) */}
      {/* ================================================================= */}
      <motion.div
        style={{ opacity: heroOpacity, scale: heroScale, y: contentY }}
        className="absolute inset-0 z-10"
      >
        <NameTypography
          name={data.firstName || data.fullName}
          mouseOffset={mouseOffset}
        />
      </motion.div>

      {/* ================================================================= */}
      {/* LAYER 3: FOREGROUND PORTRAIT (Overlapping typography, z-20) */}
      {/* ================================================================= */}
      <motion.div
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="absolute inset-0 z-20 pointer-events-none"
      >
        <ForegroundPortrait
          imageSrc={data.portraitPath}
          altText={data.portraitAlt}
          mouseOffset={mouseOffset}
        />
      </motion.div>

      {/* ================================================================= */}
      {/* LAYER 4: EDITORIAL UI & SUPPORTING METADATA (z-30) */}
      {/* ================================================================= */}
      {/* Top Editorial Status & Role */}
      <div className="relative z-30 pt-24 sm:pt-28 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto w-full flex items-center justify-between pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs uppercase tracking-widest font-mono text-slate-300">
            {data.status}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-widest font-mono text-slate-400"
        >
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          <span>{data.role}</span>
        </motion.div>
      </div>

      {/* Side Editorial Taglines (Desktop) */}
      <div className="relative z-30 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto w-full hidden md:flex items-center justify-between pointer-events-none my-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[220px] text-left"
        >
          <span className="text-[11px] font-mono tracking-widest uppercase text-accent block mb-1">
            Identity
          </span>
          <p className="text-xs text-slate-300 font-light leading-relaxed">
            {data.heroTaglineLeft}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[220px] text-right"
        >
          <span className="text-[11px] font-mono tracking-widest uppercase text-accent-blue block mb-1">
            Philosophy
          </span>
          <p className="text-xs text-slate-300 font-light leading-relaxed">
            {data.heroTaglineRight}
          </p>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator & Exploration Callout */}
      <div className="relative z-30 pb-8 sm:pb-10 px-6 max-w-7xl mx-auto w-full flex flex-col items-center pointer-events-auto">
        <motion.button
          onClick={scrollToNext}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -3 }}
          className="group flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent/40 rounded-lg p-2"
          aria-label="Scroll to exploration sections"
        >
          <span className="text-[10px] uppercase font-mono tracking-ultra text-slate-400 group-hover:text-accent transition-colors">
            Scroll To Explore
          </span>
          <div className="w-5 h-9 rounded-full border border-white/20 flex items-start justify-center p-1 group-hover:border-accent/50 transition-colors">
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{
                duration: 2.0,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-1.5 h-1.5 rounded-full bg-accent"
            />
          </div>
          <ChevronDown className="w-4 h-4 text-slate-500 group-hover:text-accent transition-colors -mt-1" />
        </motion.button>
      </div>
    </section>
  );
};
