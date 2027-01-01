"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  User,
  FolderKanban,
  Wrench,
  Briefcase,
  GraduationCap,
  Award,
  Trophy,
  Mail,
  Image as ImageIcon,
  Eye,
  UploadCloud,
  LogOut,
  Menu,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  ExternalLink,
} from "lucide-react";
import type { PortfolioContentBundle } from "@/types/portfolio";
import { initialContentBundle } from "@/data/portfolio";
import {
  CONTENT_FILE_PATHS,
  GITHUB_BRANCH,
  GITHUB_OWNER,
  GITHUB_REPO,
  loadPortfolioWorkspace,
  publishAtomicCommit,
  verifyAdminSession,
  type AdminSession,
  type ContentKey,
  type MediaAsset,
  type RepoStatusInfo,
  type StagedUpload,
} from "@/lib/github-cms";
import { AdminLogin } from "./AdminLogin";
import { ConfirmDialog } from "./ConfirmDialog";
import { PreviewModal } from "./PreviewModal";
import { OverviewPanel, type AdminSectionId } from "./sections/OverviewPanel";
import { ProfileEditor } from "./sections/ProfileEditor";
import { ProjectsEditor } from "./sections/ProjectsEditor";
import { SkillsEditor } from "./sections/SkillsEditor";
import {
  AchievementsEditor,
  CertificationsEditor,
  EducationEditor,
  ExperienceEditor,
} from "./sections/RecordsEditor";
import { ContactEditor } from "./sections/ContactEditor";
import { MediaLibraryPanel } from "./sections/MediaLibraryPanel";

const SESSION_STORAGE_KEY = "bvp_admin_cms_session";

interface ToastItem {
  id: string;
  type: "success" | "error";
  message: string;
}

const NAV_ITEMS: {
  id: AdminSectionId;
  label: string;
  icon: React.ElementType;
  contentKey?: ContentKey;
}[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "profile", label: "Profile & About", icon: User, contentKey: "profile" },
  { id: "projects", label: "Projects", icon: FolderKanban, contentKey: "projects" },
  { id: "skills", label: "Skills", icon: Wrench, contentKey: "skills" },
  { id: "experience", label: "Experience", icon: Briefcase, contentKey: "experience" },
  { id: "education", label: "Education", icon: GraduationCap, contentKey: "education" },
  { id: "certifications", label: "Certifications", icon: Award, contentKey: "certifications" },
  { id: "achievements", label: "Achievements", icon: Trophy, contentKey: "achievements" },
  { id: "contact", label: "Contact", icon: Mail, contentKey: "contact" },
  { id: "media", label: "Media Library", icon: ImageIcon },
];

export const AdminApp: React.FC = () => {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [loadingWorkspace, setLoadingWorkspace] = useState(false);

  const [activeSection, setActiveSection] = useState<AdminSectionId>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [savedContent, setSavedContent] = useState<PortfolioContentBundle>(
    () => structuredClone(initialContentBundle)
  );
  const [draftContent, setDraftContent] = useState<PortfolioContentBundle>(
    () => structuredClone(initialContentBundle)
  );
  const [repoMedia, setRepoMedia] = useState<MediaAsset[]>([]);
  const [stagedUploads, setStagedUploads] = useState<StagedUpload[]>([]);
  const [stagedDeletions, setStagedDeletions] = useState<string[]>([]);
  const [repoStatus, setRepoStatus] = useState<RepoStatusInfo | null>(null);

  const [previewOpen, setPreviewOpen] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);
  const [commitMessage, setCommitMessage] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [lastCommitUrl, setLastCommitUrl] = useState<string | null>(null);

  const [confirmDiscardOpen, setConfirmDiscardOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const notify = useCallback((type: "success" | "error", message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5200);
  }, []);

  const hydrateWorkspace = useCallback(
    async (activeSession: AdminSession) => {
      setLoadingWorkspace(true);
      try {
        const { content, media, repoStatus: status } =
          await loadPortfolioWorkspace(
            activeSession.token,
            activeSession.apiBase
          );
        setSavedContent(structuredClone(content));
        setDraftContent(structuredClone(content));
        setRepoMedia(media);
        setRepoStatus(status);
        setStagedUploads([]);
        setStagedDeletions([]);
      } catch (err) {
        notify(
          "error",
          err instanceof Error
            ? `Failed to sync repository: ${err.message}`
            : "Failed to sync repository."
        );
      } finally {
        setLoadingWorkspace(false);
      }
    },
    [notify]
  );

  // Restore session from sessionStorage if present and re-verify server-side
  useEffect(() => {
    const restore = async () => {
      try {
        const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
        if (!raw) {
          setCheckingSession(false);
          return;
        }
        const parsed = JSON.parse(raw) as {
          token?: string;
          apiBase?: string;
        };
        if (parsed.token && parsed.apiBase) {
          const verified = await verifyAdminSession(
            parsed.token,
            parsed.apiBase
          );
          setSession(verified);
          await hydrateWorkspace(verified);
        }
      } catch {
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      } finally {
        setCheckingSession(false);
      }
    };
    void restore();
  }, [hydrateWorkspace]);

  // Compute dirty keys & change summary
  const dirtyKeys = useMemo(() => {
    const keys = Object.keys(CONTENT_FILE_PATHS) as ContentKey[];
    return keys.filter(
      (k) =>
        JSON.stringify(draftContent[k]) !== JSON.stringify(savedContent[k])
    );
  }, [draftContent, savedContent]);

  const totalPendingChanges =
    dirtyKeys.length + stagedUploads.length + stagedDeletions.length;

  // Browser tab unload guard when unsaved changes exist
  useEffect(() => {
    if (totalPendingChanges === 0) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [totalPendingChanges]);

  // Merge existing repo media + newly staged uploads
  const combinedMedia = useMemo<MediaAsset[]>(() => {
    const map = new Map<string, MediaAsset>();
    for (const item of repoMedia) {
      map.set(item.repoPath, item);
    }
    for (const upload of stagedUploads) {
      map.set(upload.repoPath, {
        repoPath: upload.repoPath,
        publicPath: upload.publicPath,
        name: upload.name,
        folder: upload.folder,
        size: upload.size,
        previewUrl: upload.previewUrl,
        staged: true,
      });
    }
    return Array.from(map.values()).sort((a, b) =>
      a.publicPath.localeCompare(b.publicPath)
    );
  }, [repoMedia, stagedUploads]);

  const stagedPreviews = useMemo(() => {
    const map: Record<string, string> = {};
    for (const u of stagedUploads) {
      map[u.publicPath] = u.previewUrl;
    }
    return map;
  }, [stagedUploads]);

  const handleAuthenticated = async (newSession: AdminSession) => {
    window.sessionStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({
        token: newSession.token,
        apiBase: newSession.apiBase,
      })
    );
    setSession(newSession);
    notify("success", `Signed in as ${newSession.username}`);
    await hydrateWorkspace(newSession);
  };

  const performSignOut = () => {
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    setSession(null);
    setStagedUploads([]);
    setStagedDeletions([]);
    setConfirmLogoutOpen(false);
  };

  const handleStageUpload = useCallback((upload: StagedUpload) => {
    setStagedUploads((prev) => [
      ...prev.filter((u) => u.repoPath !== upload.repoPath),
      upload,
    ]);
    setStagedDeletions((prev) => prev.filter((p) => p !== upload.repoPath));
  }, []);

  const handleStageDeleteMedia = useCallback((repoPath: string) => {
    // If deleting a newly staged upload not yet committed, simply unstage it
    setStagedUploads((prev) => {
      const wasStagedOnly = prev.some((u) => u.repoPath === repoPath);
      if (wasStagedOnly) {
        return prev.filter((u) => u.repoPath !== repoPath);
      }
      setStagedDeletions((dels) =>
        dels.includes(repoPath) ? dels : [...dels, repoPath]
      );
      return prev;
    });
  }, []);

  const openPublishDialog = () => {
    const parts: string[] = [];
    if (dirtyKeys.length > 0) {
      parts.push(`update ${dirtyKeys.join(", ")}`);
    }
    if (stagedUploads.length > 0) {
      parts.push(`add ${stagedUploads.length} media file(s)`);
    }
    if (stagedDeletions.length > 0) {
      parts.push(`remove ${stagedDeletions.length} media file(s)`);
    }
    setCommitMessage(`cms: ${parts.join("; ") || "update portfolio content"}`);
    setPublishOpen(true);
  };

  const handlePublish = async () => {
    if (!session || totalPendingChanges === 0) return;
    setPublishing(true);
    try {
      const changedContent: Partial<PortfolioContentBundle> = {};
      for (const key of dirtyKeys) {
        // Assign typed section payload cleanly
        (changedContent as Record<ContentKey, unknown>)[key] =
          draftContent[key];
      }

      const result = await publishAtomicCommit(session.token, session.apiBase, {
        changedContent,
        uploads: stagedUploads,
        deletions: stagedDeletions,
        commitMessage:
          commitMessage.trim() || "cms: update portfolio content",
      });

      setLastCommitUrl(result.commitUrl);
      setPublishOpen(false);
      notify(
        "success",
        `Published commit ${result.commitSha.slice(
          0,
          7
        )} to ${GITHUB_BRANCH}. GitHub Actions will rebuild & deploy automatically.`
      );
      await hydrateWorkspace(session);
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? `Publish failed: ${err.message}` : "Publish failed."
      );
    } finally {
      setPublishing(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#08090b] text-slate-300 flex items-center justify-center gap-3 font-mono text-xs">
        <Loader2 className="w-4 h-4 text-accent animate-spin" />
        <span>Verifying admin session...</span>
      </div>
    );
  }

  if (!session) {
    return <AdminLogin onAuthenticated={handleAuthenticated} />;
  }

  const activeNavMeta = NAV_ITEMS.find((n) => n.id === activeSection);

  const renderSection = () => {
    switch (activeSection) {
      case "overview":
        return (
          <OverviewPanel
            content={draftContent}
            media={combinedMedia}
            repoStatus={repoStatus}
            dirtyCount={totalPendingChanges}
            refreshing={loadingWorkspace}
            onNavigate={setActiveSection}
            onRefresh={() => void hydrateWorkspace(session)}
          />
        );
      case "profile":
        return (
          <ProfileEditor
            value={draftContent.profile}
            mediaLibrary={combinedMedia}
            stagedPreviews={stagedPreviews}
            onChange={(profile) =>
              setDraftContent((prev) => ({ ...prev, profile }))
            }
            onStageUpload={handleStageUpload}
            onNotify={notify}
          />
        );
      case "projects":
        return (
          <ProjectsEditor
            value={draftContent.projects}
            mediaLibrary={combinedMedia}
            stagedPreviews={stagedPreviews}
            onChange={(projects) =>
              setDraftContent((prev) => ({ ...prev, projects }))
            }
            onStageUpload={handleStageUpload}
            onNotify={notify}
          />
        );
      case "skills":
        return (
          <SkillsEditor
            value={draftContent.skills}
            onChange={(skills) =>
              setDraftContent((prev) => ({ ...prev, skills }))
            }
          />
        );
      case "experience":
        return (
          <ExperienceEditor
            value={draftContent.experience}
            onChange={(experience) =>
              setDraftContent((prev) => ({ ...prev, experience }))
            }
          />
        );
      case "education":
        return (
          <EducationEditor
            value={draftContent.education}
            onChange={(education) =>
              setDraftContent((prev) => ({ ...prev, education }))
            }
          />
        );
      case "certifications":
        return (
          <CertificationsEditor
            value={draftContent.certifications}
            mediaLibrary={combinedMedia}
            stagedPreviews={stagedPreviews}
            onChange={(certifications) =>
              setDraftContent((prev) => ({ ...prev, certifications }))
            }
            onStageUpload={handleStageUpload}
            onNotify={notify}
          />
        );
      case "achievements":
        return (
          <AchievementsEditor
            value={draftContent.achievements}
            mediaLibrary={combinedMedia}
            stagedPreviews={stagedPreviews}
            onChange={(achievements) =>
              setDraftContent((prev) => ({ ...prev, achievements }))
            }
            onStageUpload={handleStageUpload}
            onNotify={notify}
          />
        );
      case "contact":
        return (
          <ContactEditor
            value={draftContent.contact}
            onChange={(contact) =>
              setDraftContent((prev) => ({ ...prev, contact }))
            }
          />
        );
      case "media":
        return (
          <MediaLibraryPanel
            media={combinedMedia}
            stagedPreviews={stagedPreviews}
            stagedDeletions={stagedDeletions}
            onStageUpload={handleStageUpload}
            onStageDelete={handleStageDeleteMedia}
            onNotify={notify}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#08090b] text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col justify-between bg-[#0a0c11] border-r border-white/[0.08] p-4 fixed inset-y-0 left-0 z-30">
        <div className="flex flex-col gap-5 overflow-y-auto">
          <div className="flex items-center justify-between px-2 pt-1">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-accent/15 border border-accent/35 flex items-center justify-center font-mono text-xs font-bold text-accent">
                {draftContent.profile.personal.monogram}
              </span>
              <div>
                <p className="text-sm font-bold text-white leading-tight">
                  Portfolio CMS
                </p>
                <p className="font-mono text-[10px] text-slate-500">
                  Git-Backed Admin
                </p>
              </div>
            </Link>
          </div>

          <nav aria-label="Admin sections" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              const isDirty =
                (item.contentKey && dirtyKeys.includes(item.contentKey)) ||
                (item.id === "media" &&
                  (stagedUploads.length > 0 || stagedDeletions.length > 0));

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-white/[0.09] text-white border border-white/[0.12]"
                      : "text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? "text-accent" : "text-slate-500"
                      }`}
                    />
                    <span>{item.label}</span>
                  </span>
                  {isDirty && (
                    <span
                      className="w-2 h-2 rounded-full bg-amber-300"
                      title="Unsaved changes"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Signed-in Admin Footer */}
        <div className="pt-4 mt-4 border-t border-white/[0.08] flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-full bg-accent/15 border border-accent/35 flex items-center justify-center font-mono text-xs font-bold text-accent uppercase flex-shrink-0">
              {session.username.slice(0, 2)}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                {session.username}
              </p>
              <p className="font-mono text-[10px] text-accent truncate">
                Administrator
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              totalPendingChanges > 0
                ? setConfirmLogoutOpen(true)
                : performSignOut()
            }
            aria-label="Sign out"
            title="Sign out"
            className="p-2 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />
          <aside className="relative w-72 max-w-[85vw] bg-[#0a0c11] border-r border-white/[0.10] p-4 flex flex-col justify-between z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/[0.08]">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  Portfolio CMS
                </span>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Close sidebar"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveSection(item.id);
                        setMobileNavOpen(false);
                      }}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium ${
                        isActive
                          ? "bg-white/[0.09] text-white border border-white/[0.12]"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? "text-accent" : "text-slate-500"
                        }`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileNavOpen(false);
                if (totalPendingChanges > 0) setConfirmLogoutOpen(true);
                else performSignOut();
              }}
              className="mt-6 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs font-mono text-rose-300"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </aside>
        </div>
      )}

      {/* Main Workspace Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-20 bg-[#08090b]/90 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 rounded-xl bg-white/[0.06] border border-white/[0.10] text-slate-200"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-white truncate">
                {activeNavMeta?.label || "Dashboard"}
              </h1>
              <p className="font-mono text-[10px] text-slate-500 hidden sm:block">
                {GITHUB_OWNER}/{GITHUB_REPO} ({GITHUB_BRANCH})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {totalPendingChanges > 0 && (
              <button
                type="button"
                onClick={() => setConfirmDiscardOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.10] border border-white/[0.10] font-mono text-[11px] text-slate-300 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Discard</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] font-mono text-[11px] uppercase tracking-wider text-slate-200 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-accent-blue" />
              <span className="hidden sm:inline">Preview</span>
            </button>

            <button
              type="button"
              disabled={totalPendingChanges === 0 || publishing}
              onClick={openPublishDialog}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent hover:bg-[#7af2df] text-[#08090b] font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors disabled:opacity-40"
            >
              <UploadCloud className="w-4 h-4" />
              <span>
                Publish{totalPendingChanges > 0 ? ` (${totalPendingChanges})` : ""}
              </span>
            </button>
          </div>
        </header>

        {/* Latest Commit Banner */}
        {lastCommitUrl && (
          <div className="mx-4 sm:mx-6 lg:mx-8 mt-4 p-3.5 rounded-xl bg-accent/10 border border-accent/30 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-accent font-mono flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Changes committed to GitHub. Automatic Firebase deployment triggered.
            </span>
            <a
              href={lastCommitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-white underline inline-flex items-center gap-1"
            >
              <span>Inspect Commit</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}

        {/* Active Section Body */}
        <main className="p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {loadingWorkspace ? (
            <div className="py-24 flex flex-col items-center justify-center gap-3 text-slate-400 font-mono text-xs">
              <Loader2 className="w-6 h-6 text-accent animate-spin" />
              <span>Loading latest content &amp; media from GitHub...</span>
            </div>
          ) : (
            renderSection()
          )}
        </main>
      </div>

      {/* Preview Before Publishing */}
      <PreviewModal
        open={previewOpen}
        content={draftContent}
        stagedPreviews={stagedPreviews}
        onClose={() => setPreviewOpen(false)}
      />

      {/* Publish Confirmation & Commit Message Modal */}
      {publishOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="publish-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#0d0f15] border border-white/[0.14] shadow-2xl p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2
                id="publish-modal-title"
                className="text-base font-bold text-white"
              >
                Publish Changes to GitHub
              </h2>
              <button
                type="button"
                disabled={publishing}
                onClick={() => setPublishOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] max-h-44 overflow-y-auto">
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-2">
                Files in this atomic commit ({totalPendingChanges})
              </p>
              <ul className="flex flex-col gap-1 font-mono text-xs">
                {dirtyKeys.map((k) => (
                  <li key={k} className="text-accent">
                    M {CONTENT_FILE_PATHS[k]}
                  </li>
                ))}
                {stagedUploads.map((u) => (
                  <li key={u.repoPath} className="text-accent-blue">
                    A {u.repoPath}
                  </li>
                ))}
                {stagedDeletions.map((d) => (
                  <li key={d} className="text-rose-300">
                    D {d}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <label
                htmlFor="commit-msg-input"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
              >
                Git Commit Message
              </label>
              <input
                id="commit-msg-input"
                type="text"
                value={commitMessage}
                onChange={(e) => setCommitMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.12] text-sm text-white"
              />
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={publishing}
                onClick={() => setPublishOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.12] text-xs font-mono uppercase text-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={publishing}
                onClick={() => void handlePublish()}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-accent hover:bg-[#7af2df] text-[#08090b] text-xs font-mono font-semibold uppercase tracking-wider disabled:opacity-50"
              >
                {publishing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Committing...</span>
                  </>
                ) : (
                  <>
                    <UploadCloud className="w-4 h-4" />
                    <span>Commit &amp; Deploy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Discard Unsaved Changes Confirmation */}
      <ConfirmDialog
        open={confirmDiscardOpen}
        title="Discard Unsaved Changes?"
        description="This resets all unpublished edits and staged media uploads back to the latest GitHub commit."
        confirmLabel="Discard All"
        onConfirm={() => {
          setDraftContent(structuredClone(savedContent));
          setStagedUploads([]);
          setStagedDeletions([]);
          setConfirmDiscardOpen(false);
          notify("success", "Reverted workspace to last synced commit.");
        }}
        onCancel={() => setConfirmDiscardOpen(false)}
      />

      {/* Sign Out With Unsaved Changes Confirmation */}
      <ConfirmDialog
        open={confirmLogoutOpen}
        title="Unsaved Changes Pending"
        description="You have unpublished edits. Sign out anyway and lose your local draft?"
        confirmLabel="Sign Out"
        tone="warning"
        onConfirm={performSignOut}
        onCancel={() => setConfirmLogoutOpen(false)}
      />

      {/* Toast Notification Stack */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-[110] flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)]"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-3.5 rounded-xl border shadow-2xl backdrop-blur-xl flex items-start gap-2.5 text-xs ${
              toast.type === "success"
                ? "bg-[#0c1416]/95 border-accent/40 text-slate-100"
                : "bg-[#1a0d12]/95 border-rose-500/40 text-rose-100"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
            )}
            <span className="flex-1 leading-relaxed">{toast.message}</span>
            <button
              type="button"
              onClick={() =>
                setToasts((prev) => prev.filter((t) => t.id !== toast.id))
              }
              className="text-slate-400 hover:text-white"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
