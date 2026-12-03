
"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
} from "framer-motion";

import { PortfolioData, ProjectDetail } from "@/types/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetailModal } from "./ProjectDetailModal";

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
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    margin: "-100px",
  });

  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("personal");

  const personalProjects = data.items.filter(
    (project) => project.projectType === "personal"
  );

  const volunteeringProjects = data.items.filter(
    (project) => project.projectType === "volunteering"
  );

  const filteredProjects =
    activeFilter === "personal"
      ? personalProjects
      : volunteeringProjects;

  const handleFilterChange = (filter: ProjectFilter) => {
    setActiveFilter(filter);

    // Close the project modal when changing categories
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-28 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto z-20"
    >
      {/* Editorial Section Label */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs uppercase tracking-ultra text-accent">
          #03 // EXHIBITION
        </span>

        <div className="h-[1px] w-16 bg-accent/40" />
      </div>

      {/* Header */}
      <div className="mb-12">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
          {data.headline}
        </h2>

        <p className="text-slate-400 font-light text-base sm:text-lg mt-3 max-w-xl">
          {data.subheadline}
        </p>
      </div>

      {/* Project Category Selector */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-1 p-1 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl">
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
                onClick={() => handleFilterChange(filter.id)}
                className={`relative flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full font-mono text-[10px] sm:text-xs uppercase tracking-wider transition-colors duration-300 ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="project-filter-indicator"
                    className="absolute inset-0 rounded-full bg-white/[0.10] border border-white/[0.12]"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                <span className="relative z-10">
                  {filter.label}
                </span>

                <span
                  className={`relative z-10 text-[9px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "bg-white/[0.04] text-slate-500"
                  }`}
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
          className="flex flex-col gap-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{
            duration: 0.35,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 40 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0 }
                  : {}
              }
              transition={{
                duration: 0.8,
                delay: idx * 0.15,
                ease: [0.16, 1, 0.3, 1],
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

      {/* Deep Inspection Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
