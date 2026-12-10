"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, Shield } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";
import { NameTypography } from "./NameTypography";
import { ForegroundPortrait } from "./ForegroundPortrait";
import { EASE_EDITORIAL, SPRING_PARALLAX } from "@/lib/motion";
import { dispatchScenePulse } from "@/lib/utils";

interface AppleDepthHeroProps {
  data: PortfolioData["personal"];
}

export const AppleDepthHero: React.FC<AppleDepthHeroProps> = ({ data }) => {
  const containerRef = useRef<HTMLElement>(null);

  // Zero-re-render pointer parallax driven by MotionValues
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, SPRING_PARALLAX);
  const pointerY = useSpring(rawPointerY, SPRING_PARALLAX);

  const bgShiftX = useTransform(pointerX, [-1, 1], [-10, 10]);
  const bgShiftY = useTransform(pointerY, [-1, 1], [-8, 8]);

  // Subtle exit transition as user scrolls from Hero into About
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.78, 1], [1, 0.45, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.965]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawPointerX.set((e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1);
      rawPointerY.set((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };

    const handlePointerLeave = () => {
      rawPointerX.set(0);
      rawPointerY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [rawPointerX, rawPointerY]);

  const scrollToNext = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    dispatchScenePulse({
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
      intensity: 0.9,
    });

    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      aboutSection.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-[100dvh] min-h-[640px] max-h-[1120px] overflow-hidden flex flex-col justify-between"
    >
      {/* ================================================================= */}
      {/* LAYER 1: TRANSPARENT EDGE VIGNETTES (LETS 3D TOPOLOGY SHINE THRU) */}
      {/* ================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          style={{ x: bgShiftX, y: bgShiftY }}
          className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[68vw] max-w-[820px] h-[54vw] max-h-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.09)_0%,rgba(167,139,250,0.05)_48%,transparent_76%)] blur-[96px]"
        />

        {/* Top atmospheric vignette for navbar legibility */}
        <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#08090b]/85 via-[#08090b]/35 to-transparent" />

        {/* Bottom seamless blend into About section */}
        <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-[#08090b] via-[#08090b]/75 to-transparent z-30" />
      </div>

      {/* ================================================================= */}
      {/* LAYER 2: DISPLAY NAME TYPOGRAPHY (BEHIND PORTRAIT, z-10)          */}
      {/* ================================================================= */}
      <motion.div
        style={{ opacity: heroOpacity, scale: heroScale, y: textY }}
        className="absolute inset-0 z-10"
      >
        <NameTypography
          name={data.firstName || data.fullName}
          pointerX={pointerX}
          pointerY={pointerY}
        />
      </motion.div>

      {/* ================================================================= */}
      {/* LAYER 3: FOREGROUND PORTRAIT (OVERLAPPING TYPOGRAPHY, z-20)       */}
      {/* ================================================================= */}
      <motion.div
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="absolute inset-0 z-20 pointer-events-none"
      >
        <ForegroundPortrait
          imageSrc={data.portraitPath}
          altText={data.portraitAlt}
          pointerX={pointerX}
          pointerY={pointerY}
        />
      </motion.div>

      {/* ================================================================= */}
      {/* LAYER 4: EDITORIAL STATUS, TAGLINES & SCROLL CALLOUT (z-30)       */}
      {/* ================================================================= */}
      <div className="relative z-30 pt-24 sm:pt-28 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.45, ease: EASE_EDITORIAL }}
          className="inline-flex items-center gap-2.5 max-w-full px-3.5 py-1.5 rounded-full bg-[#0b0d12]/75 border border-white/[0.10] backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2 flex-shrink-0" aria-hidden="true">
            <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-55" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          <span className="text-[10px] sm:text-[11px] uppercase tracking-widest font-mono text-slate-200 truncate">
            {data.status}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.55, ease: EASE_EDITORIAL }}
          className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b0d12]/60 border border-white/[0.08] backdrop-blur-md text-[11px] uppercase tracking-widest font-mono text-slate-300"
        >
          <Shield className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          <span>{data.role}</span>
        </motion.div>
      </div>

      {/* Side Editorial Taglines (Desktop md+) */}
      <div className="relative z-30 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto w-full hidden md:flex items-center justify-between pointer-events-none my-auto">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.6, ease: EASE_EDITORIAL }}
          className="max-w-[230px] text-left pl-3.5 border-l border-accent/40"
        >
          <span className="text-[10px] font-mono tracking-ultra uppercase text-accent block mb-1.5">
            Identity
          </span>
          <p className="text-xs text-slate-200/90 font-normal leading-relaxed">
            {data.heroTaglineLeft}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.65, ease: EASE_EDITORIAL }}
          className="max-w-[240px] text-right pr-3.5 border-r border-accent-blue/40"
        >
          <span className="text-[10px] font-mono tracking-ultra uppercase text-accent-blue block mb-1.5">
            Focus
          </span>
          <p className="text-xs text-slate-200/90 font-normal leading-relaxed">
            {data.heroTaglineRight}
          </p>
        </motion.div>
      </div>

      {/* Bottom Scroll Exploration & Compact Mobile Identity Lockup */}
      <div className="relative z-30 pb-7 sm:pb-10 px-6 max-w-7xl mx-auto w-full flex flex-col items-center gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.65, ease: EASE_EDITORIAL }}
          className="md:hidden text-center max-w-xs px-4 py-2 rounded-xl bg-[#08090b]/75 border border-white/[0.08] backdrop-blur-md"
        >
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-0.5">
            {data.role}
          </p>
          <p className="text-xs text-slate-300 leading-snug">
            {data.heroTaglineLeft}
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={scrollToNext}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.75, ease: EASE_EDITORIAL }}
          data-cursor="scroll"
          className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0b0d12]/75 border border-white/[0.12] backdrop-blur-md text-slate-300 hover:text-white hover:border-accent/50 hover:bg-[#11151e]/90 hover:-translate-y-0.5 active:scale-[0.98] transition-[color,background-color,border-color,transform] duration-[240ms] ease-editorial"
          aria-label="Scroll to About section"
        >
          <span className="text-[10px] uppercase font-mono tracking-ultra text-slate-300 group-hover:text-accent transition-colors duration-200">
            Scroll To Explore
          </span>
          <ArrowDown
            className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </motion.button>
      </div>
    </section>
  );
};
