"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Milestone, BookOpen, Rocket, Award, Compass } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";

interface JourneySectionProps {
  data: PortfolioData["journey"];
}

export const JourneySection: React.FC<JourneySectionProps> = ({ data }) => {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const categoryIcons = {
    education: BookOpen,
    project: Rocket,
    achievement: Award,
    exploration: Compass,
  };

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative w-full py-20 sm:py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto z-20"
    >
      {/* Editorial Section Label */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs uppercase tracking-ultra text-accent-violet">
          #04 // CHRONOLOGY
        </span>
        <div className="h-[1px] w-16 bg-accent-violet/40" />
      </div>

      {/* Header */}
      <div className="mb-20">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
          {data.headline}
        </h2>
        <p className="text-slate-400 font-light text-base sm:text-lg mt-3 max-w-xl">
          {data.subheadline}
        </p>
      </div>

      {/* Timeline Container */}
      <div className="relative">
        {/* Static Background Spine */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/[0.08] -translate-x-1/2" />

        {/* Dynamic Animated Glowing Spine */}
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-accent via-accent-blue to-accent-violet -translate-x-1/2 shadow-[0_0_12px_rgba(94,234,212,0.8)]"
        />

        {/* Milestones List */}
        <div className="flex flex-col gap-16 sm:gap-24">
          {data.milestones.map((item, idx) => {
            const isEven = idx % 2 === 0;
            const Icon = categoryIcons[item.category] || Milestone;

            return (
              <div
                key={idx}
                className={`relative flex flex-col md:flex-row items-start ${
                  isEven ? "md:flex-row-reverse" : ""
                } gap-8 md:gap-16`}
              >
                {/* Center Node Indicator */}
                <div className="absolute left-4 md:left-1/2 top-4 -translate-x-1/2 z-10 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-charcoal-900 border-2 border-accent flex items-center justify-center shadow-[0_0_15px_rgba(94,234,212,0.5)]">
                    <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                  </div>
                </div>

                {/* Milestone Content Card */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full md:w-[calc(50%-3rem)] pl-12 md:pl-0 ${
                    isEven ? "md:text-left" : "md:text-right"
                  }`}
                >
                  <div
                    className={`p-6 sm:p-8 rounded-3xl bg-charcoal-800/60 border border-white/[0.08] backdrop-blur-xl hover:border-white/20 transition-all duration-300 relative group ${
                      isEven ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    {/* Period & Category Header */}
                    <div
                      className={`flex items-center gap-2 mb-3 ${
                        isEven ? "md:justify-start" : "md:justify-end"
                      }`}
                    >
                      <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-semibold">
                        {item.year} {item.period && `• ${item.period}`}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {item.category}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs text-slate-400 mb-4">
                      {item.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-slate-300 font-light leading-relaxed mb-6">
                      {item.description}
                    </p>

                    {/* Tags */}
                    {item.tags && item.tags.length > 0 && (
                      <div
                        className={`flex flex-wrap gap-1.5 ${
                          isEven ? "md:justify-start" : "md:justify-end"
                        }`}
                      >
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-lg bg-white/[0.04] border border-white/[0.06] font-mono text-[10px] text-slate-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Empty Spacer on desktop opposite side */}
                <div className="hidden md:block md:w-[calc(50%-3rem)]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
