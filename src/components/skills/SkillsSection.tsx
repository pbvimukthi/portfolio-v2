"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  ShieldCheck,
  Wrench,
  Users,
  Terminal,
  Cpu,
  Globe,
  Lock,
  Database,
  Layers,
  Pause,
  Play,
} from "lucide-react";
import { PortfolioData, SkillCategory } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  EASE_EDITORIAL,
  REVEAL_VIEWPORT,
  SPRING_NAV,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SkillsSectionProps {
  data: PortfolioData["skills"];
}

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  programming: Code2,
  code: Code2,
  cybersecurity: ShieldCheck,
  shield: ShieldCheck,
  productivity: Wrench,
  wrench: Wrench,
  "soft-skills": Users,
  users: Users,
  terminal: Terminal,
  cpu: Cpu,
  globe: Globe,
  lock: Lock,
  database: Database,
  layers: Layers,
};

function resolveCategoryIcon(cat: SkillCategory): React.ElementType {
  if (cat.icon && CATEGORY_ICONS[cat.icon.toLowerCase()]) {
    return CATEGORY_ICONS[cat.icon.toLowerCase()];
  }
  return CATEGORY_ICONS[cat.id] || Terminal;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ data }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [tickerPaused, setTickerPaused] = useState(false);

  const displayedCategories: SkillCategory[] =
    selectedCategory === "all"
      ? data.categories
      : data.categories.filter((cat) => cat.id === selectedCategory);

  const filterOptions = [
    { id: "all", label: "All", icon: null as React.ElementType | null },
    ...data.categories.map((cat) => ({
      id: cat.id,
      label: cat.title.split("&")[0].trim(),
      icon: resolveCategoryIcon(cat),
    })),
  ];

  return (
    <section
      id="skills"
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto z-20"
    >
      {/* Editorial Section Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs uppercase tracking-ultra text-accent-blue">
          #02 // TOOLING &amp; DISCIPLINES
        </span>
        <div className="h-px w-16 bg-accent-blue/40" aria-hidden="true" />
      </div>

      {/* Header + Unified Concentric Filter Bar */}
      <div className="flex flex-col gap-6 mb-10 sm:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
        >
          <h2 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-white leading-[1.08]">
            {data.headline}
          </h2>
          <p className="text-slate-400 font-normal text-base sm:text-lg mt-3 max-w-xl leading-relaxed">
            {data.subheadline}
          </p>
        </motion.div>

        {/* Concentric rounded-2xl shell + rounded-xl tabs (zero corner clipping when wrapping) */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl max-w-full bg-[#0c0e13]/85 border border-white/[0.10] backdrop-blur-md self-start"
        >
          {filterOptions.map((option) => {
            const isActive = selectedCategory === option.id;
            const Icon = option.icon;

            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(option.id)}
                data-cursor="action"
                className={cn(
                  "relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono text-[11px] uppercase tracking-wider whitespace-nowrap",
                  "transition-colors duration-200",
                  isActive
                    ? "text-white font-medium"
                    : "text-slate-400 hover:text-slate-100"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-indicator"
                    className="absolute inset-0 rounded-xl bg-white/[0.09] border border-white/[0.14]"
                    transition={SPRING_NAV}
                  />
                )}
                {Icon && (
                  <Icon
                    className={cn(
                      "w-3.5 h-3.5 relative z-10 transition-colors duration-200",
                      isActive ? "text-accent" : "text-slate-500"
                    )}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Skill Category Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          role="tabpanel"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
          className={cn(
            "grid grid-cols-1 gap-5",
            displayedCategories.length > 1 ? "md:grid-cols-2" : "max-w-4xl"
          )}
        >
          {displayedCategories.map((cat) => {
            const Icon = resolveCategoryIcon(cat);
            const countLabel = String(cat.skills.length).padStart(2, "0");

            return (
              <SpotlightCard
                key={cat.id}
                tone="blue"
                className="p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-accent-blue/10 border border-accent-blue/25 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon
                          className="w-4 h-4 text-accent"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                          {cat.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                          {cat.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-[11px] text-slate-400 whitespace-nowrap pt-1">
                      {countLabel} AREAS
                    </span>
                  </div>

                  {/* Calm Informational Skill Chips (No Fake Button Bounce) */}
                  <ul
                    className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.06]"
                    aria-label={`${cat.title} skills`}
                  >
                    {cat.skills.map((skill) => (
                      <li
                        key={skill.name}
                        title={skill.description || undefined}
                        className={cn(
                          "px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-2 transition-colors duration-200",
                          skill.highlight
                            ? "bg-white/[0.07] text-white border border-accent/30"
                            : "bg-white/[0.025] text-slate-300 border border-white/[0.07] hover:border-white/[0.16] hover:text-white"
                        )}
                      >
                        {skill.highlight && (
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span>{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Seamless Pure-CSS Horizontal Ticker with WCAG 2.2.2 Pause Control */}
      <div className="mt-14 pt-6 border-t border-white/[0.08]">
        <div className="flex items-center justify-between gap-4 mb-3">
          <span className="font-mono text-[10px] uppercase tracking-ultra text-slate-400">
            Core Focus Stream
          </span>
          <button
            type="button"
            onClick={() => setTickerPaused((prev) => !prev)}
            data-cursor="action"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] hover:border-accent/40 font-mono text-[10px] uppercase tracking-wider text-slate-400 hover:text-white transition-colors duration-200"
            aria-label={tickerPaused ? "Play skills ticker" : "Pause skills ticker"}
          >
            {tickerPaused ? (
              <>
                <Play className="w-3 h-3 text-accent" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3 text-accent" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>

        <div className="marquee-shell relative overflow-hidden py-2">
          <div
            aria-hidden="true"
            className="absolute left-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-r from-[#08090b] to-transparent z-10 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute right-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-l from-[#08090b] to-transparent z-10 pointer-events-none"
          />

          <div
            className="marquee-track"
            data-paused={tickerPaused ? "true" : "false"}
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 ? true : undefined}
                className="flex items-center gap-7 pr-7 text-xs font-mono uppercase tracking-widest text-slate-400"
              >
                {data.tickerSkills.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="inline-flex items-center gap-7 whitespace-nowrap"
                  >
                    <span className="hover:text-accent transition-colors duration-200">
                      {item}
                    </span>
                    <span className="text-white/20 text-[9px]" aria-hidden="true">
                      ◆
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
