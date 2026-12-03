
"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
} from "lucide-react";
import { ProjectDetail } from "@/types/portfolio";

interface ProjectDetailModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || !isMounted) return null;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-charcoal-900 border border-white/15 rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.9)] z-10 flex flex-col my-auto"
        >
          {/* Header Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between p-6 bg-charcoal-900/90 backdrop-blur-lg border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-accent px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
                {project.category}
              </span>
              <span className="font-mono text-xs text-slate-400">
                {project.year}
              </span>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
              aria-label="Close project modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 flex flex-col gap-8">
            {/* Title & Subtitle */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-2">
                {project.title}
              </h2>
              <p className="text-lg text-slate-300 font-light">
                {project.subtitle}
              </p>
            </div>

            {/* Large Preview Image */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-charcoal-800">
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Metrics Ribbon if available */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                {project.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-0.5">
                      {m.label}
                    </span>
                    <span className="text-xl font-bold font-mono text-white">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Overview & Purpose */}
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                OVERVIEW & ARCHITECTURE
              </h3>
              <p className="text-base text-slate-300 font-light leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Challenge & Solution */}
            {(project.challenge || project.solution) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/[0.08]">
                {project.challenge && (
                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-rose-300 mb-2">
                      The Engineering Challenge
                    </h4>
                    <p className="text-sm text-slate-400 font-light leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                )}

                {project.solution && (
                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-300 mb-2">
                      The Architectural Solution
                    </h4>
                    <p className="text-sm text-slate-400 font-light leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Key Features List */}
            {project.keyFeatures && project.keyFeatures.length > 0 && (
              <div className="flex flex-col gap-3">
                <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                  KEY CAPABILITIES
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-300 font-light">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack */}
            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                TECHNOLOGY STACK
              </h3>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action Links */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-black font-semibold text-xs font-mono uppercase tracking-wider hover:bg-white transition-colors"
                  >
                    <span>
                      {project.projectType === "volunteering"
                        ? "View Event Gallery"
                        : "Launch Live"}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs font-mono uppercase tracking-wider border border-white/15 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
              >
                Close View &times;
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};
