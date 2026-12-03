
"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import { ProjectDetail } from "@/types/portfolio";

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
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rY = ((x - centerX) / centerX) * 6;
    const rX = -((y - centerY) / centerY) * 6;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 0.15s ease-out",
      }}
      className="group relative cursor-pointer rounded-3xl bg-charcoal-800/70 border border-white/[0.08] hover:border-white/20 p-6 sm:p-8 md:p-10 backdrop-blur-xl transition-all duration-300 overflow-hidden shadow-2xl"
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
          isEven ? "" : "lg:flex-row-reverse"
        }`}
      >
        {/* Project Info Column */}
        <div
          className={`relative lg:col-span-5 flex flex-col justify-between h-full order-2 ${
            isEven ? "lg:order-1" : "lg:order-2"
          }`}
        >
          {/* Blue Ambient Glow - Hover Only */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-1/2 -translate-y-1/2
                w-80 h-80
                rounded-full
                blur-[100px]
                bg-accent-blue/0
                group-hover:bg-accent-blue/25
                transition-all duration-700
                ${isEven ? "left-[2rem]" : "right-[2rem]"}
              `}
            />
          </div>

          {/* Text Content */}
          <div className="relative z-10 flex flex-col justify-between h-full">
            <div>
              {/* Index & Category */}
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs text-accent font-bold">
                  0{index + 1}
                </span>

                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  {project.category}
                </span>

                {project.featured && (
                  <span className="flex items-center gap-1 font-mono text-[10px] text-amber-300 px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20">
                    <Sparkles className="w-2.5 h-2.5" />
                    FEATURED
                  </span>
                )}
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-accent transition-colors duration-300 mb-2">
                {project.title}
              </h3>

              <p className="text-sm font-mono text-slate-400 mb-4">
                {project.subtitle}
              </p>

              <p className="text-sm text-slate-300 font-light leading-relaxed mb-6 line-clamp-3">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}

                {project.technologies.length > 4 && (
                  <span className="px-2 py-1 font-mono text-[11px] text-slate-500">
                    +{project.technologies.length - 4} more
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Trigger Pill */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/[0.08]">
              <span className="flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-slate-300 group-hover:text-white transition-colors">
                <span>Inspect Project</span>

                <ArrowUpRight className="w-4 h-4 text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-slate-500 hover:text-white transition-colors p-1"
                  aria-label="GitHub Repository"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Project Image Showcase Column */}
        <div
          className={`lg:col-span-7 order-1 ${
            isEven ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-charcoal-900 group-hover:border-white/25 transition-all duration-300 shadow-xl">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />

            {/* Subtle Gloss Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent pointer-events-none z-20" />

            {/* Quick Metrics Overlay */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between p-3 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono">
                <span className="text-slate-400">
                  {project.metrics[0].label}:
                </span>

                <span className="text-accent font-bold">
                  {project.metrics[0].value}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
