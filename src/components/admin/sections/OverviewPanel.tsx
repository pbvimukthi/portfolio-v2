"use client";

import React from "react";
import {
  FolderKanban,
  Wrench,
  Briefcase,
  GraduationCap,
  Award,
  Trophy,
  Image as ImageIcon,
  ExternalLink,
  GitCommitHorizontal,
  RefreshCw,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";
import type { PortfolioContentBundle } from "@/types/portfolio";
import type { MediaAsset, RepoStatusInfo } from "@/lib/github-cms";
import { GITHUB_OWNER, GITHUB_REPO } from "@/lib/github-cms";

export type AdminSectionId =
  | "overview"
  | "profile"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "certifications"
  | "achievements"
  | "contact"
  | "media";

interface OverviewPanelProps {
  content: PortfolioContentBundle;
  media: MediaAsset[];
  repoStatus: RepoStatusInfo | null;
  dirtyCount: number;
  refreshing: boolean;
  onNavigate: (section: AdminSectionId) => void;
  onRefresh: () => void;
}

export const OverviewPanel: React.FC<OverviewPanelProps> = ({
  content,
  media,
  repoStatus,
  dirtyCount,
  refreshing,
  onNavigate,
  onRefresh,
}) => {
  const countStatus = <T extends { status?: string }>(items: T[]) => ({
    total: items.length,
    published: items.filter((i) => i.status !== "draft").length,
    drafts: items.filter((i) => i.status === "draft").length,
  });

  const projStats = countStatus(content.projects.items);
  const expStats = countStatus(content.experience.items);
  const eduStats = countStatus(content.education.items);
  const certStats = countStatus(content.certifications.items);
  const achStats = countStatus(content.achievements.items);
  const totalSkills = content.skills.categories.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  const cards = [
    {
      id: "projects" as const,
      label: "Projects",
      value: projStats.total,
      sub: `${projStats.published} published • ${projStats.drafts} draft`,
      icon: FolderKanban,
      accent: "text-accent",
    },
    {
      id: "skills" as const,
      label: "Skills",
      value: totalSkills,
      sub: `${content.skills.categories.length} categories`,
      icon: Wrench,
      accent: "text-accent-blue",
    },
    {
      id: "experience" as const,
      label: "Experience",
      value: expStats.total,
      sub: `${expStats.published} published • ${expStats.drafts} draft`,
      icon: Briefcase,
      accent: "text-accent-violet",
    },
    {
      id: "education" as const,
      label: "Education",
      value: eduStats.total,
      sub: `${eduStats.published} published • ${eduStats.drafts} draft`,
      icon: GraduationCap,
      accent: "text-accent",
    },
    {
      id: "certifications" as const,
      label: "Certifications",
      value: certStats.total,
      sub: `${certStats.published} published • ${certStats.drafts} draft`,
      icon: Award,
      accent: "text-accent-blue",
    },
    {
      id: "achievements" as const,
      label: "Achievements",
      value: achStats.total,
      sub: `${achStats.published} published • ${achStats.drafts} draft`,
      icon: Trophy,
      accent: "text-amber-300",
    },
    {
      id: "media" as const,
      label: "Media Files",
      value: media.length,
      sub: "public/images/*",
      icon: ImageIcon,
      accent: "text-accent-violet",
    },
  ];

  const deployStatusBadge = () => {
    if (!repoStatus?.latestWorkflowStatus) {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
          <Clock className="w-3.5 h-3.5" />
          Actions status unavailable for token scope
        </span>
      );
    }

    if (repoStatus.latestWorkflowConclusion === "success") {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Latest Deploy: Succeeded
        </span>
      );
    }

    if (repoStatus.latestWorkflowStatus !== "completed") {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300">
          <Clock className="w-3.5 h-3.5 animate-pulse" />
          Deploy {repoStatus.latestWorkflowStatus}...
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-rose-300">
        <AlertCircle className="w-3.5 h-3.5" />
        Latest Deploy: {repoStatus.latestWorkflowConclusion || "failed"}
      </span>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-[#0e1017] border border-white/[0.10] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
            Dashboard Overview
          </span>
          <h2 className="text-2xl font-bold text-white tracking-tight mt-1">
            Welcome back, {content.profile.personal.firstName}
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Edit any portfolio section below. Publishing commits your changes
            atomically to GitHub and triggers automatic Firebase Hosting
            deployment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.11] text-xs font-mono uppercase tracking-wider text-slate-200 transition-colors disabled:opacity-50"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-accent ${
                refreshing ? "animate-spin" : ""
              }`}
            />
            <span>Sync Repo</span>
          </button>

          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.11] text-xs font-mono uppercase tracking-wider text-slate-200 transition-colors"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5 text-accent-blue" />
          </a>

          <a
            href="/projects"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.11] text-xs font-mono uppercase tracking-wider text-slate-200 transition-colors"
          >
            <span>Projects Page</span>
            <ExternalLink className="w-3.5 h-3.5 text-accent-blue" />
          </a>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="text-left p-5 rounded-2xl bg-[#0d0f15] hover:bg-[#12151e] border border-white/[0.08] hover:border-white/[0.18] transition-all flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  {card.label}
                </span>
                <span className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                  <Icon className={`w-4 h-4 ${card.accent}`} />
                </span>
              </div>
              <div>
                <p className="text-3xl font-extrabold font-mono text-white">
                  {String(card.value).padStart(2, "0")}
                </p>
                <p className="text-xs font-mono text-slate-500 mt-1">
                  {card.sub}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Repository & Deployment Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-[#0d0f15] border border-white/[0.08]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <GitCommitHorizontal className="w-4 h-4 text-accent" />
              GitHub Source of Truth
            </span>
            <a
              href={`https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] text-accent-blue hover:underline flex items-center gap-1"
            >
              <span>
                {GITHUB_OWNER}/{GITHUB_REPO}
              </span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {repoStatus ? (
            <div className="flex flex-col gap-2 text-xs">
              <p className="text-slate-200 font-medium truncate">
                {repoStatus.latestCommitMessage}
              </p>
              <p className="font-mono text-slate-500">
                SHA: {repoStatus.latestCommitSha.slice(0, 7)}
                {repoStatus.latestCommitDate
                  ? ` • ${new Date(repoStatus.latestCommitDate).toLocaleString()}`
                  : ""}
              </p>
            </div>
          ) : (
            <p className="text-xs text-slate-500">No commit info loaded yet.</p>
          )}
        </div>

        <div className="p-5 rounded-2xl bg-[#0d0f15] border border-white/[0.08] flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
              Pipeline &amp; Draft State
            </span>
            {repoStatus?.latestWorkflowUrl && (
              <a
                href={repoStatus.latestWorkflowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] text-accent hover:underline flex items-center gap-1"
              >
                <span>View Actions Run</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            {deployStatusBadge()}
            <p className="text-xs font-mono text-slate-400">
              {dirtyCount > 0
                ? `${dirtyCount} pending local change(s) ready to preview & publish.`
                : "Workspace is clean and synced with GitHub."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
