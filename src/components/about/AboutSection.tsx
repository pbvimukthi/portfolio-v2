"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Compass, Cpu, Layers, Sparkles } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";

interface AboutSectionProps {
  data: PortfolioData["about"];
  personal: PortfolioData["personal"];
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  data,
  personal,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const valueIcons = [Sparkles, Cpu, Layers];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto z-20"
    >
      {/* Editorial Section Label */}
      <div className="flex items-center gap-3 mb-10">
        <span className="font-mono text-xs uppercase tracking-ultra text-accent">
          #01 // ABOUT
        </span>
        <div className="h-[1px] w-16 bg-accent/40" />
      </div>

      {/* Main Editorial Asymmetrical Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Massive Editorial Statement & Philosophy (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col gap-8"
        >
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
            {data.headline}
          </h2>

          <p className="text-xl sm:text-2xl font-light text-slate-300 leading-relaxed border-l-2 border-accent/60 pl-6 my-2">
            “{data.statement}”
          </p>

          <div className="flex flex-col gap-5 text-slate-400 font-light text-base sm:text-lg leading-relaxed">
            {data.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Core Values / Philosophy Grid */}
          <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {data.values.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <div
                  key={val.title}
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-accent/40 hover:bg-white/[0.04] transition-all duration-300 group"
                >
                  <Icon className="w-5 h-5 text-accent mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="text-sm font-semibold text-white mb-1.5 font-mono">
                    {val.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Column: Metadata, Interests & Quick Facts (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          {/* Quick Facts Terminal Card */}
          <div className="p-6 sm:p-7 rounded-3xl bg-charcoal-800/80 border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/[0.08]">
              <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
                PROFILE METADATA
              </span>
              <span className="font-mono text-[10px] text-accent px-2 py-0.5 rounded-full bg-accent/10 border border-accent/20">
                VERIFIED
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {data.quickFacts.map((fact) => (
                <div key={fact.label} className="flex flex-col">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                    {fact.label}
                  </span>
                  <span className="text-sm font-medium text-slate-200">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interests & Exploration Cluster */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md">
            <div className="flex items-center gap-2 mb-4">
              <Compass className="w-4 h-4 text-accent-violet" />
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate-300">
                PASSIONS & EXPLORATIONS
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {data.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300 hover:border-accent hover:text-white transition-colors cursor-default"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Personal Monogram Quote Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-charcoal-800/60 to-charcoal-900/60 border border-white/[0.06] flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center font-mono font-bold text-accent text-sm flex-shrink-0">
              {personal.monogram}
            </div>
            <div>
              <p className="text-xs text-slate-300 font-light italic">
                “Building tools and interactive mediums that empower human curiosity.”
              </p>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mt-1">
                — {personal.fullName}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
