"use client";

import React from "react";
import { X, Sparkles, ExternalLink } from "lucide-react";
import type { PortfolioContentBundle } from "@/types/portfolio";
import { buildPortfolioData } from "@/data/portfolio";

interface PreviewModalProps {
  open: boolean;
  content: PortfolioContentBundle;
  stagedPreviews: Record<string, string>;
  onClose: () => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({
  open,
  content,
  stagedPreviews,
  onClose,
}) => {
  if (!open) return null;

  const previewData = buildPortfolioData(content);
  const resolveImg = (path: string) => stagedPreviews[path] || path;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
    >
      <div className="w-full max-w-5xl max-h-[88vh] flex flex-col rounded-2xl bg-[#08090b] border border-white/[0.15] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#0d0f15] border-b border-white/[0.09]">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
              Pre-Publish Snapshot
            </span>
            <h2
              id="preview-modal-title"
              className="text-base font-bold text-white"
            >
              Live Portfolio Preview (Published Items Only)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-8">
          {/* Profile & Hero Preview */}
          <div className="p-6 rounded-2xl bg-[#0e1015] border border-white/[0.09] flex flex-col sm:flex-row items-center gap-6">
            {previewData.personal.portraitPath && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={resolveImg(previewData.personal.portraitPath)}
                alt={previewData.personal.portraitAlt}
                className="w-24 h-28 object-contain rounded-xl bg-black/40 border border-white/[0.08]"
              />
            )}
            <div>
              <span className="font-mono text-[11px] text-accent uppercase tracking-widest">
                {previewData.personal.status}
              </span>
              <h3 className="text-2xl font-extrabold text-white mt-1">
                {previewData.personal.fullName}
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                {previewData.personal.role} • {previewData.personal.location}
              </p>
              <p className="text-xs text-slate-400 mt-2 max-w-2xl leading-relaxed">
                {previewData.about.statement}
              </p>
            </div>
          </div>

          {/* Published Projects Preview */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
              /projects — Published Entries ({previewData.projects.items.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {previewData.projects.items.map((proj) => (
                <div
                  key={proj.slug}
                  className="p-4 rounded-xl bg-[#0e1015] border border-white/[0.08] flex gap-3.5"
                >
                  {proj.coverImage && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={resolveImg(proj.coverImage)}
                      alt={proj.title}
                      className="w-24 h-16 rounded-lg object-cover border border-white/[0.08] flex-shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] uppercase text-slate-400">
                        {proj.projectType} • {proj.year}
                      </span>
                      {proj.featured && (
                        <Sparkles className="w-3 h-3 text-amber-300" />
                      )}
                    </div>
                    <p className="text-sm font-bold text-white truncate">
                      {proj.title}
                    </p>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">
                      {proj.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Journey & Credentials Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent-violet mb-3">
                Journey Timeline ({previewData.journey.milestones.length})
              </h3>
              <ul className="flex flex-col gap-2">
                {previewData.journey.milestones.map((m, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-xl bg-[#0e1015] border border-white/[0.08]"
                  >
                    <span className="font-mono text-[10px] text-accent">
                      {m.period || m.year} • {m.category.toUpperCase()}
                    </span>
                    <p className="text-sm font-semibold text-white">{m.title}</p>
                    <p className="text-xs text-slate-400">{m.subtitle}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent-blue mb-3">
                Certifications ({previewData.certifications.items.length}) &amp;
                Contact
              </h3>
              <div className="flex flex-col gap-2">
                {previewData.certifications.items.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-3 rounded-xl bg-[#0e1015] border border-white/[0.08] flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {cert.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        {cert.issuer} • {cert.issueDate}
                      </p>
                    </div>
                    {cert.credentialUrl && (
                      <ExternalLink className="w-3.5 h-3.5 text-accent" />
                    )}
                  </div>
                ))}

                <div className="p-4 rounded-xl bg-[#0e1015] border border-white/[0.08] mt-1">
                  <p className="font-mono text-xs text-white">
                    {previewData.contact.email}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {previewData.contact.socials.length} social profile(s) linked
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
