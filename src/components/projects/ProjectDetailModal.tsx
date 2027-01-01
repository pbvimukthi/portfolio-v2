"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { X, ExternalLink, Github, CheckCircle2 } from "lucide-react";
import { ProjectDetail } from "@/types/portfolio";
import { InteractiveButton } from "@/components/ui/InteractiveButton";
import { dispatchTopLayerChanged } from "@/lib/utils";

interface ProjectDetailModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  // Retain the last project briefly so closing CSS transitions render content cleanly
  const [renderedProject, setRenderedProject] = useState<ProjectDetail | null>(
    project
  );

  useEffect(() => {
    if (project) {
      setRenderedProject(project);
    }
  }, [project]);

  // Open / close native top-layer modal dialog
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
        // Promote custom cursor above newly opened top-layer dialog
        dispatchTopLayerChanged();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Sync native Esc / backdrop light-dismiss close events back to React state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      onClose();
    };

    // Progressive light-dismiss fallback for browsers without <dialog closedby="any">
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const supportsClosedBy =
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype;

    const handlePointerDown = (e: PointerEvent) => {
      if (supportsClosedBy) return;
      pressedOutside = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (supportsClosedBy) return;
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("close", handleNativeClose);
    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("close", handleNativeClose);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [onClose]);

  const active = project ?? renderedProject;
  const isVolunteering = active?.projectType === "volunteering";

  const labels = {
    overview: isVolunteering
      ? "Overview & Contribution"
      : "Overview & Implementation",
    challenge: isVolunteering
      ? "The Coordination Challenge"
      : "The Technical Challenge",
    solution: "The Approach",
    features: isVolunteering ? "Key Contributions" : "Key Features",
    stack: isVolunteering ? "Skills & Tools" : "Technology Stack",
    liveCta: isVolunteering ? "View Event Gallery" : "Launch Live",
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="portfolio-modal"
    >
      {active && (
        <div className="relative w-full max-h-[90dvh] overflow-y-auto overscroll-contain bg-[#0b0d12] border border-white/[0.14] rounded-2xl shadow-[0_30px_90px_rgba(0,0,0,0.92)] flex flex-col">
          {/* Sticky Header Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#0b0d12]/92 backdrop-blur-lg border-b border-white/[0.09]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent px-2.5 py-1 rounded-md bg-accent/10 border border-accent/25">
                {active.category}
              </span>
              <span className="font-mono text-xs text-slate-400">
                {active.year}
              </span>
            </div>

            <InteractiveButton
              variant="icon"
              size="icon"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
              autoFocus
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </InteractiveButton>
          </div>

          {/* Modal Body */}
          <div className="p-5 sm:p-8 flex flex-col gap-7">
            {/* Level-1 Modal Heading (top-level modal window scope) */}
            <div>
              <h1
                id={titleId}
                className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-2"
              >
                {active.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 font-normal">
                {active.subtitle}
              </p>
            </div>

            {/* Cover Image Preview */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden border border-white/[0.10] bg-charcoal-900">
              <Image
                src={active.coverImage}
                alt={`${active.title} cover image`}
                fill
                sizes="(max-width: 768px) 95vw, 840px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0b0d12]/55 via-transparent to-transparent pointer-events-none"
              />
            </div>

            {/* Additional Project Gallery Images (if present) */}
            {active.galleryImages && active.galleryImages.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {active.galleryImages.map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.09] bg-charcoal-900"
                  >
                    <Image
                      src={imgUrl}
                      alt={`${active.title} screenshot ${idx + 1}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 95vw, 420px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Optional Metrics */}
            {active.metrics && active.metrics.length > 0 && (
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                {active.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col">
                    <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-0.5">
                      {m.label}
                    </dt>
                    <dd className="text-xl font-bold font-mono text-white">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Overview */}
            <div className="flex flex-col gap-2.5">
              <h2 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                {labels.overview}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
                {active.description}
              </p>
            </div>

            {/* Challenge & Approach */}
            {(active.challenge || active.solution) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-5 border-t border-white/[0.08]">
                {active.challenge && (
                  <div className="p-5 rounded-xl bg-white/[0.025] border border-white/[0.07]">
                    <h2 className="font-mono text-xs uppercase tracking-wider text-rose-300 mb-2">
                      {labels.challenge}
                    </h2>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {active.challenge}
                    </p>
                  </div>
                )}

                {active.solution && (
                  <div className="p-5 rounded-xl bg-white/[0.025] border border-white/[0.07]">
                    <h2 className="font-mono text-xs uppercase tracking-wider text-accent mb-2">
                      {labels.solution}
                    </h2>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {active.solution}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Key Features / Contributions */}
            {active.keyFeatures && active.keyFeatures.length > 0 && (
              <div className="flex flex-col gap-3">
                <h2 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                  {labels.features}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {active.keyFeatures.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.025] border border-white/[0.06]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-accent flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-xs sm:text-sm text-slate-300 leading-snug">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Stack / Skills */}
            <div className="flex flex-col gap-3">
              <h2 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                {labels.stack}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {active.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.09] text-xs font-mono text-slate-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Unified Footer Action Bar */}
            <div className="pt-5 border-t border-white/[0.09] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {active.liveUrl && (
                  <InteractiveButton
                    href={active.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                    cursorMode="external"
                  >
                    <span>{labels.liveCta}</span>
                    <ExternalLink
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </InteractiveButton>
                )}

                {active.githubUrl && (
                  <InteractiveButton
                    href={active.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="md"
                    cursorMode="external"
                  >
                    <Github className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    <span>View Repository</span>
                  </InteractiveButton>
                )}
              </div>

              <InteractiveButton
                variant="ghost"
                size="sm"
                onClick={() => dialogRef.current?.close()}
              >
                Close View
              </InteractiveButton>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
