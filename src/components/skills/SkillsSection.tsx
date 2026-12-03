"use client";

import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Sparkles, Terminal, Palette, Box, Layers } from "lucide-react";
import { PortfolioData, SkillCategory } from "@/types/portfolio";

interface SkillsSectionProps {
  data: PortfolioData["skills"];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ data }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categoryIcons: Record<string, React.ElementType> = {
    development: Terminal,
    "graphics-3d": Box,
    "backend-core": Layers,
    "creative-tools": Palette,
  };

  const displayedCategories: SkillCategory[] =
    selectedCategory === "all"
      ? data.categories
      : data.categories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-24 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto z-20 overflow-hidden"
    >
      {/* Editorial Section Label */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs uppercase tracking-ultra text-accent-blue">
          #02 // TOOLING & DISCIPLINES
        </span>
        <div className="h-[1px] w-16 bg-accent-blue/40" />
      </div>

      {/* Header Headline */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            {data.headline}
          </h2>
          <p className="text-slate-400 font-light text-base sm:text-lg mt-3 max-w-xl">
            {data.subheadline}
          </p>
        </div>

        {/* Category Switcher Tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent ${
              selectedCategory === "all"
                ? "bg-white/15 text-white font-semibold shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
            }`}
          >
            All Disciplines
          </button>
          {data.categories.map((cat) => {
            const Icon = categoryIcons[cat.id] || Terminal;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent ${
                  selectedCategory === cat.id
                    ? "bg-white/15 text-white font-semibold shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.title.split("&")[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Skill Clusters Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {displayedCategories.map((cat) => {
            const Icon = categoryIcons[cat.id] || Terminal;
            return (
              <div
                key={cat.id}
                className="p-7 sm:p-8 rounded-3xl bg-charcoal-800/60 border border-white/[0.08] backdrop-blur-xl hover:border-white/20 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Subtle corner light */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none group-hover:bg-accent-blue/10 transition-colors" />

                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-4 h-4 text-accent" />
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        {cat.title}
                      </h3>
                    </div>
                    <p className="text-xs font-mono text-slate-400">
                      {cat.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-600 group-hover:text-slate-400 transition-colors">
                    0{cat.skills.length} TOOLS
                  </span>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2.5 pt-4">
                  {cat.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className={`px-3.5 py-2 rounded-xl font-mono text-xs transition-all duration-200 cursor-default flex items-center gap-2 ${
                        skill.highlight
                          ? "bg-white/[0.08] text-white border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.06)]"
                          : "bg-white/[0.03] text-slate-300 border border-white/[0.06] hover:border-white/15 hover:text-white"
                      }`}
                    >
                      {skill.highlight && (
                        <Sparkles className="w-3 h-3 text-accent animate-pulse" />
                      )}
                      <span>{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Infinite Horizontal Kinetic Ticker */}
      <div className="mt-16 pt-8 border-t border-white/[0.08] relative overflow-hidden -mx-6 sm:-mx-12 md:-mx-16">
        <div className="absolute left-0 inset-y-0 w-24 bg-gradient-to-r from-[#08090b] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-24 bg-gradient-to-l from-[#08090b] to-transparent z-10 pointer-events-none" />

        <div className="flex whitespace-nowrap overflow-hidden select-none py-2">
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex items-center gap-8 text-xs font-mono uppercase tracking-ultra text-slate-500"
          >
            {data.tickerSkills.concat(data.tickerSkills).map((item, idx) => (
              <span key={idx} className="flex items-center gap-8">
                <span className="hover:text-accent transition-colors">
                  {item}
                </span>
                <span className="text-white/20">◆</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
