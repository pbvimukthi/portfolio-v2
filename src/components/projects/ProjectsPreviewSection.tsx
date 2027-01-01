"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FolderGit2, HeartHandshake, Sparkles } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { interactiveButtonVariants } from "@/components/ui/InteractiveButton";
import { EASE_EDITORIAL, REVEAL_VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ProjectsPreviewSectionProps {
  data: PortfolioData["projects"];
}

export const ProjectsPreviewSection: React.FC<ProjectsPreviewSectionProps> = ({
  data,
}) => {
  const personalCount = data.items.filter(
    (item) => item.projectType === "personal"
  ).length;
  const volunteeringCount = data.items.filter(
    (item) => item.projectType === "volunteering"
  ).length;
  const featuredCount = data.items.filter((item) => item.featured).length;
  const totalCount = data.items.length;

  const uniqueCategories = Array.from(
    new Set(data.items.map((item) => item.category))
  ).slice(0, 4);

  const stats = [
    {
      label: "Total Works",
      value: String(totalCount).padStart(2, "0"),
      icon: Sparkles,
      accent: "text-accent",
    },
    {
      label: "Personal Projects",
      value: String(personalCount).padStart(2, "0"),
      icon: FolderGit2,
      accent: "text-accent-blue",
    },
    {
      label: "Volunteering Contributions",
      value: String(volunteeringCount).padStart(2, "0"),
      icon: HeartHandshake,
      accent: "text-accent-violet",
    },
  ];

  return (
    <section
      id="projects"
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto z-20"
    >
      {/* Editorial Section Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs uppercase tracking-ultra text-accent">
          #03 // EXHIBITION
        </span>
        <div className="h-px w-16 bg-accent/40" aria-hidden="true" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
      >
        <SpotlightCard tone="cyan" className="p-7 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Existing Heading, Introductory Copy & Primary CTA */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.08]">
                {data.headline}
              </h2>

              <p className="text-slate-300 font-normal text-base sm:text-lg max-w-xl leading-relaxed">
                {data.subheadline}
              </p>

              <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
                Explore the complete archive of personal software projects and
                university volunteering contributions—including technical
                breakdowns, roles, tools, and live galleries—on the dedicated
                projects page.
              </p>

              {uniqueCategories.length > 0 && (
                <ul
                  className="flex flex-wrap gap-2 pt-1"
                  aria-label="Project and contribution categories"
                >
                  {uniqueCategories.map((category) => (
                    <li
                      key={category}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.035] border border-white/[0.08] font-mono text-[11px] text-slate-300"
                    >
                      {category}
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  href="/projects"
                  data-cursor="action"
                  className={cn(
                    interactiveButtonVariants({
                      variant: "primary",
                      size: "lg",
                    })
                  )}
                >
                  <span>View Projects</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                {featuredCount > 0 && (
                  <span className="font-mono text-xs text-slate-400">
                    Including{" "}
                    <span className="text-accent font-semibold">
                      {featuredCount} featured
                    </span>{" "}
                    highlights
                  </span>
                )}
              </div>
            </div>

            {/* Right: Compact Contribution Statistics */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center flex-shrink-0">
                        <Icon
                          className={cn("w-4 h-4", stat.accent)}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider text-slate-300 leading-snug">
                        {stat.label}
                      </span>
                    </div>
                    <span className="font-mono text-2xl font-bold text-white flex-shrink-0">
                      {stat.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </section>
  );
};
