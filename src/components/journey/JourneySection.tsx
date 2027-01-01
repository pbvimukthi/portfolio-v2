"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Milestone,
  BookOpen,
  Rocket,
  Award,
  Compass,
  Briefcase,
  ExternalLink,
} from "lucide-react";
import { CertificationsContent, PortfolioData } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CertificationsStrip } from "./CertificationsStrip";
import { EASE_EDITORIAL, REVEAL_VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface JourneySectionProps {
  data: PortfolioData["journey"];
  certifications?: CertificationsContent;
}

const CATEGORY_ICONS = {
  education: BookOpen,
  experience: Briefcase,
  project: Rocket,
  achievement: Award,
  exploration: Compass,
};

export const JourneySection: React.FC<JourneySectionProps> = ({
  data,
  certifications,
}) => {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="journey"
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto z-20"
    >
      {/* Editorial Section Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs uppercase tracking-ultra text-accent-violet">
          #04 // CHRONOLOGY
        </span>
        <div className="h-px w-16 bg-accent-violet/40" aria-hidden="true" />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
        className="mb-16 sm:mb-20"
      >
        <h2 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-white leading-[1.08]">
          {data.headline}
        </h2>
        <p className="text-slate-400 font-normal text-base sm:text-lg mt-3 max-w-xl leading-relaxed">
          {data.subheadline}
        </p>
      </motion.div>

      {/* Timeline Container */}
      <div ref={timelineRef} className="relative">
        {/* Static Background Spine */}
        <div
          aria-hidden="true"
          className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-px bg-white/[0.10] -translate-x-1/2"
        />

        {/* GPU-Composited Animated Spine Fill */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-accent via-accent-blue to-accent-violet -translate-x-1/2 shadow-[0_0_12px_rgba(94,234,212,0.55)]"
        />

        {/* Ordered Milestones List */}
        <ol className="flex flex-col gap-12 sm:gap-16">
          {data.milestones.map((item, idx) => {
            const isEven = idx % 2 === 0;
            const Icon = CATEGORY_ICONS[item.category] || Milestone;

            // Avoid redundant "2015 • 2015" labels when period matches year
            const normalizedPeriod = item.period?.trim();
            const dateBadge =
              normalizedPeriod && normalizedPeriod !== item.year.trim()
                ? normalizedPeriod
                : item.year;

            return (
              <li
                key={`${item.year}-${item.title}`}
                className={cn(
                  "relative flex flex-col md:flex-row items-start gap-6 md:gap-[4.5rem]",
                  isEven ? "md:flex-row-reverse" : ""
                )}
              >
                {/* Category Icon Medallion Node */}
                <div
                  aria-hidden="true"
                  className="absolute left-[18px] md:left-1/2 top-5 -translate-x-1/2 z-10 flex items-center justify-center"
                >
                  <div className="w-9 h-9 rounded-full bg-[#0b0d12] border border-accent/55 flex items-center justify-center shadow-[0_0_18px_-4px_rgba(94,234,212,0.55)]">
                    <Icon className="w-4 h-4 text-accent" />
                  </div>
                </div>

                {/* Milestone Card */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                  className={cn(
                    "w-full md:w-[calc(50%-2.25rem)] pl-14 md:pl-0",
                    isEven ? "md:text-left" : "md:text-right"
                  )}
                >
                  <SpotlightCard
                    tone="violet"
                    className={cn(
                      "p-6 sm:p-7",
                      isEven ? "md:mr-auto" : "md:ml-auto"
                    )}
                  >
                    {/* Date Badge & Category */}
                    <div
                      className={cn(
                        "flex flex-wrap items-center gap-2.5 mb-3.5",
                        isEven ? "md:justify-start" : "md:justify-end"
                      )}
                    >
                      <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-accent/10 border border-accent/25 text-accent font-semibold">
                        {dateBadge}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {item.category}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-1">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs text-slate-400 mb-3.5">
                      {item.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-slate-300/90 leading-relaxed mb-5">
                      {item.description}
                    </p>

                    {item.link && (
                      <div
                        className={cn(
                          "mb-4 flex",
                          isEven ? "md:justify-start" : "md:justify-end"
                        )}
                      >
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="external"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent hover:text-white transition-colors"
                        >
                          <span>View Supporting Link</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    )}

                    {/* Tags */}
                    {item.tags && item.tags.length > 0 && (
                      <ul
                        className={cn(
                          "flex flex-wrap gap-1.5",
                          isEven ? "md:justify-start" : "md:justify-end"
                        )}
                      >
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="px-2.5 py-0.5 rounded-md bg-white/[0.035] border border-white/[0.07] font-mono text-[10px] text-slate-400"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </SpotlightCard>
                </motion.div>

                {/* Desktop Opposite Column Spacer */}
                <div className="hidden md:block md:w-[calc(50%-2.25rem)]" />
              </li>
            );
          })}
        </ol>
      </div>

      {certifications && <CertificationsStrip data={certifications} />}
    </section>
  );
};
