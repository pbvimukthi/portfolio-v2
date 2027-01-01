"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import { ProjectDetail } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn, dispatchScenePulse } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectDetail;
  index: number;
  onSelect: (project: ProjectDetail) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onSelect,
}) => {
  const isEven = index % 2 === 0;
  const formattedIndex = String(index + 1).padStart(2, "0");

  const triggerInspect = (e?: React.MouseEvent) => {
    if (e) {
      dispatchScenePulse({
        x: e.clientX / Math.max(window.innerWidth, 1),
        y: e.clientY / Math.max(window.innerHeight, 1),
        intensity: 0.75,
      });
    }
    onSelect(project);
  };

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("a, button")) return;
    triggerInspect(e);
  };

  return (
    <SpotlightCard
      as="article"
      interactive
      tone="cyan"
      onClick={handleCardClick}
      data-cursor="inspect"
      className="group p-5 sm:p-7 md:p-9 cursor-pointer"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-11 items-center">
        {/* Project Details Column */}
        <div
          className={cn(
            "lg:col-span-5 flex flex-col justify-between h-full order-2",
            isEven ? "lg:order-1" : "lg:order-2"
          )}
        >
          <div>
            {/* Index, Category, Year & Featured Pill */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="font-mono text-xs text-accent font-semibold">
                {formattedIndex}
              </span>
              <span className="text-white/20" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                {project.category}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                • {project.year}
              </span>

              {project.featured && (
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-amber-300 px-2 py-0.5 rounded-md bg-amber-400/10 border border-amber-400/25">
                  <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                  FEATURED
                </span>
              )}
            </div>

            {/* Title & Subtitle */}
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-accent transition-colors duration-200 mb-2">
              {project.title}
            </h3>

            <p className="text-xs sm:text-sm font-mono text-slate-400 mb-4 leading-relaxed">
              {project.subtitle}
            </p>

            <p className="text-sm text-slate-300/90 font-normal leading-relaxed mb-6 line-clamp-3">
              {project.description}
            </p>

            {/* Technology / Skill Tags */}
            <ul
              className="flex flex-wrap gap-2 mb-7"
              aria-label={`Technologies and skills for ${project.title}`}
            >
              {project.technologies.slice(0, 4).map((tech) => (
                <li
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.035] border border-white/[0.08] font-mono text-[11px] text-slate-300"
                >
                  {tech}
                </li>
              ))}

              {project.technologies.length > 4 && (
                <li className="px-2 py-1 font-mono text-[11px] text-slate-500">
                  +{project.technologies.length - 4} more
                </li>
              )}
            </ul>
          </div>

          {/* Semantic Keyboard-Accessible Action Footer */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={(e) => triggerInspect(e)}
              data-cursor="inspect"
              className="inline-flex items-center gap-2 py-1 text-xs font-mono uppercase tracking-wider text-slate-200 group-hover:text-white transition-colors duration-200 rounded-lg"
            >
              <span>Inspect Project</span>
              <ArrowUpRight
                className="w-4 h-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="external"
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.10] border border-white/[0.08] hover:border-accent-blue/45 text-slate-400 hover:text-white transition-[color,background-color,border-color] duration-200"
                aria-label={`View ${project.title} on GitHub`}
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Project Visual Preview Column */}
        <div
          className={cn(
            "lg:col-span-7 order-1",
            isEven ? "lg:order-2" : "lg:order-1"
          )}
        >
          <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.10] bg-charcoal-900 group-hover:border-white/[0.22] transition-colors duration-300 shadow-xl">
            <Image
              src={project.coverImage}
              alt={`${project.title} preview`}
              fill
              priority={index === 0}
              fetchPriority={index === 0 ? "high" : undefined}
              loading={index === 0 ? undefined : "lazy"}
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.035]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#08090b]/55 via-transparent to-transparent pointer-events-none"
            />

            {project.metrics && project.metrics.length > 0 && (
              <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#08090b]/75 backdrop-blur-md border border-white/[0.10] text-xs font-mono">
                <span className="text-slate-400">
                  {project.metrics[0].label}
                </span>
                <span className="text-accent font-semibold">
                  {project.metrics[0].value}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
};
