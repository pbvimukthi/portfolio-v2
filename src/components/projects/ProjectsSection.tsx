"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioData, ProjectDetail } from "@/types/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetailModal } from "./ProjectDetailModal";
import {
  EASE_EDITORIAL,
  REVEAL_VIEWPORT,
  SPRING_NAV,
} from "@/lib/motion";
import { cn, dispatchScenePulse } from "@/lib/utils";

interface ProjectsSectionProps {
  data: PortfolioData["projects"];
  selectedProject: ProjectDetail | null;
  setSelectedProject: React.Dispatch<
    React.SetStateAction<ProjectDetail | null>
  >;
}

type ProjectFilter = "personal" | "volunteering";

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  data,
  selectedProject,
  setSelectedProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("personal");

  const personalProjects = data.items.filter(
    (project) => project.projectType === "personal"
  );

  const volunteeringProjects = data.items.filter(
    (project) => project.projectType === "volunteering"
  );

  const filteredProjects =
    activeFilter === "personal" ? personalProjects : volunteeringProjects;

  const handleFilterChange = (
    filter: ProjectFilter,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (filter === activeFilter) return;
    setActiveFilter(filter);
    setSelectedProject(null);

    const rect = e.currentTarget.getBoundingClientRect();
    dispatchScenePulse({
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
      intensity: 0.65,
    });
  };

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

      {/* Header + Unified Concentric Category Filter */}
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

        {/* Concentric rounded-2xl shell + rounded-xl tabs (matches SkillsSection) */}
        <div
          role="tablist"
          aria-label="Filter projects by type"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl max-w-full border border-white/[0.10] bg-[#0c0e13]/85 backdrop-blur-md self-start"
        >
          {(
            [
              {
                id: "personal",
                label: "Personal Projects",
                count: personalProjects.length,
              },
              {
                id: "volunteering",
                label: "Volunteering",
                count: volunteeringProjects.length,
              },
            ] as const
          ).map((filter) => {
            const isActive = activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={(e) => handleFilterChange(filter.id, e)}
                data-cursor="action"
                className={cn(
                  "relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl font-mono text-[11px] uppercase tracking-wider whitespace-nowrap",
                  "transition-colors duration-200",
                  isActive
                    ? "text-white font-medium"
                    : "text-slate-400 hover:text-slate-100"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-indicator"
                    className="absolute inset-0 rounded-xl bg-white/[0.09] border border-white/[0.14]"
                    transition={SPRING_NAV}
                  />
                )}

                <span className="relative z-10">{filter.label}</span>
                <span
                  className={cn(
                    "relative z-10 text-[10px] px-1.5 py-0.5 rounded-md transition-colors duration-200",
                    isActive
                      ? "bg-accent/15 text-accent"
                      : "bg-white/[0.05] text-slate-500"
                  )}
                >
                  {String(filter.count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Projects Stack */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          role="tabpanel"
          className="flex flex-col gap-7 sm:gap-9"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
        >
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{
                duration: 0.68,
                delay: Math.min(idx * 0.08, 0.24),
                ease: EASE_EDITORIAL,
              }}
            >
              <ProjectCard
                project={project}
                index={idx}
                onSelect={setSelectedProject}
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Native Top-Layer Inspection Dialog */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
