"use client";

import React, { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Sparkles,
  Trash2,
  ArrowUp,
  ArrowDown,
  Edit3,
  Eye,
  EyeOff,
  X,
} from "lucide-react";
import type { ProjectDetail, ProjectsContent } from "@/types/portfolio";
import type { MediaAsset, StagedUpload } from "@/lib/github-cms";
import { slugifyFilename } from "@/lib/image-optimizer";
import { ImagePickerField } from "../ImagePickerField";
import { ConfirmDialog } from "../ConfirmDialog";

interface ProjectsEditorProps {
  value: ProjectsContent;
  mediaLibrary: MediaAsset[];
  stagedPreviews: Record<string, string>;
  onChange: (next: ProjectsContent) => void;
  onStageUpload: (upload: StagedUpload) => void;
  onNotify: (type: "success" | "error", msg: string) => void;
}

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.11] text-sm text-white placeholder-slate-500 focus:border-accent transition-colors";
const labelCls =
  "block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5";

function createBlankProject(order: number): ProjectDetail {
  return {
    slug: `new-project-${Date.now().toString(36)}`,
    title: "Untitled Project",
    subtitle: "",
    category: "Software Development",
    year: String(new Date().getFullYear()),
    featured: false,
    order,
    status: "published",
    projectType: "personal",
    coverImage: "",
    galleryImages: [],
    description: "",
    challenge: "",
    solution: "",
    keyFeatures: [],
    technologies: [],
    liveUrl: "",
    githubUrl: "",
    metrics: [],
  };
}

export const ProjectsEditor: React.FC<ProjectsEditorProps> = ({
  value,
  mediaLibrary,
  stagedPreviews,
  onChange,
  onStageUpload,
  onNotify,
}) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<
    "all" | "personal" | "volunteering" | "published" | "draft" | "featured"
  >("all");
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ProjectDetail | null>(null);
  const [techInput, setTechInput] = useState("");
  const [featureInput, setFeatureInput] = useState("");

  const sortedItems = useMemo(
    () => [...value.items].sort((a, b) => (a.order ?? 999) - (b.order ?? 999)),
    [value.items]
  );

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sortedItems.filter((item) => {
      if (filter === "personal" && item.projectType !== "personal") return false;
      if (filter === "volunteering" && item.projectType !== "volunteering")
        return false;
      if (filter === "published" && item.status === "draft") return false;
      if (filter === "draft" && item.status !== "draft") return false;
      if (filter === "featured" && !item.featured) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.technologies.join(" ").toLowerCase().includes(q)
      );
    });
  }, [sortedItems, search, filter]);

  const activeProject =
    value.items.find((p) => p.slug === editingSlug) || null;

  const updateProject = (slug: string, updater: (p: ProjectDetail) => ProjectDetail) => {
    onChange({
      ...value,
      items: value.items.map((item) => (item.slug === slug ? updater(item) : item)),
    });
  };

  const handleAddProject = () => {
    const nextOrder =
      value.items.reduce((max, item) => Math.max(max, item.order ?? 0), 0) + 1;
    const blank = createBlankProject(nextOrder);
    onChange({
      ...value,
      items: [...value.items, blank],
    });
    setEditingSlug(blank.slug);
  };

  const handleReorder = (slug: string, direction: -1 | 1) => {
    const list = [...sortedItems];
    const index = list.findIndex((p) => p.slug === slug);
    const swapIdx = index + direction;
    if (index < 0 || swapIdx < 0 || swapIdx >= list.length) return;
    [list[index], list[swapIdx]] = [list[swapIdx], list[index]];
    const normalized = list.map((item, idx) => ({ ...item, order: idx + 1 }));
    onChange({ ...value, items: normalized });
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    onChange({
      ...value,
      items: value.items.filter((p) => p.slug !== deleteTarget.slug),
    });
    if (editingSlug === deleteTarget.slug) setEditingSlug(null);
    onNotify("success", `Removed "${deleteTarget.title}". Publish to apply to GitHub.`);
    setDeleteTarget(null);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Section Intro Settings */}
      <div className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Section Headline</label>
          <input
            type="text"
            value={value.headline}
            onChange={(e) => onChange({ ...value, headline: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Section Subheadline</label>
          <input
            type="text"
            value={value.subheadline}
            onChange={(e) =>
              onChange({ ...value, subheadline: e.target.value })
            }
            className={inputCls}
          />
        </div>
      </div>

      {/* Toolbar: Add, Search, Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              "all",
              "personal",
              "volunteering",
              "published",
              "draft",
              "featured",
            ] as const
          ).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-xl font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                filter === tab
                  ? "bg-white/[0.11] text-white border-white/[0.20]"
                  : "bg-white/[0.03] text-slate-400 border-white/[0.07] hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 lg:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#0d0f15] border border-white/[0.10] text-sm text-white placeholder-slate-500"
            />
          </div>

          <button
            type="button"
            onClick={handleAddProject}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent hover:bg-[#7af2df] text-[#08090b] font-mono text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>New Project</span>
          </button>
        </div>
      </div>

      {/* Main Master-Detail Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Project List */}
        <div
          className={`flex flex-col gap-3 ${
            activeProject ? "xl:col-span-5" : "xl:col-span-12"
          }`}
        >
          {filteredItems.map((project, idx) => {
            const isSelected = project.slug === editingSlug;
            const isDraft = project.status === "draft";
            const thumb =
              stagedPreviews[project.coverImage] ||
              project.coverImage ||
              mediaLibrary.find((m) => m.publicPath === project.coverImage)
                ?.previewUrl ||
              "";

            return (
              <div
                key={project.slug}
                className={`p-4 rounded-2xl border transition-colors flex items-center gap-3.5 ${
                  isSelected
                    ? "bg-[#131722] border-accent/55"
                    : "bg-[#0d0f15] border-white/[0.08] hover:border-white/[0.18]"
                }`}
              >
                <div className="w-20 h-14 rounded-lg overflow-hidden bg-black/50 border border-white/[0.08] flex-shrink-0">
                  {thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumb}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-mono text-[10px] text-slate-600">
                      NO IMG
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span
                      className={`px-2 py-0.5 rounded-md font-mono text-[10px] uppercase ${
                        isDraft
                          ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                          : "bg-accent/10 text-accent border border-accent/25"
                      }`}
                    >
                      {isDraft ? "Draft" : "Published"}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 uppercase">
                      {project.projectType} • {project.year}
                    </span>
                    {project.featured && (
                      <Sparkles className="w-3 h-3 text-amber-300" />
                    )}
                  </div>
                  <p className="text-sm font-semibold text-white truncate">
                    {project.title}
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    {project.category}
                  </p>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => handleReorder(project.slug, -1)}
                    disabled={idx === 0}
                    aria-label="Move up"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] disabled:opacity-30"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReorder(project.slug, 1)}
                    disabled={idx === filteredItems.length - 1}
                    aria-label="Move down"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] disabled:opacity-30"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingSlug(project.slug)}
                    aria-label={`Edit ${project.title}`}
                    className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-white"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(project)}
                    aria-label={`Delete ${project.title}`}
                    className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Project Form */}
        {activeProject && (
          <div className="xl:col-span-7 rounded-2xl bg-[#0d0f15] border border-white/[0.12] p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <div>
                <h3 className="text-base font-bold text-white">
                  Editing: {activeProject.title}
                </h3>
                <p className="font-mono text-[11px] text-slate-500">
                  Slug: {activeProject.slug}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingSlug(null)}
                aria-label="Close editor"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Project Name</label>
                <input
                  type="text"
                  value={activeProject.title}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    const oldSlug = activeProject.slug;
                    const prevAuto = slugifyFilename(activeProject.title);
                    const shouldSyncSlug =
                      oldSlug.startsWith("new-project-") ||
                      oldSlug === prevAuto;
                    const nextSlug = shouldSyncSlug
                      ? slugifyFilename(nextTitle) || oldSlug
                      : oldSlug;
                    updateProject(oldSlug, (p) => ({
                      ...p,
                      title: nextTitle,
                      slug: nextSlug,
                    }));
                    if (nextSlug !== oldSlug) {
                      setEditingSlug(nextSlug);
                    }
                  }}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>URL Slug</label>
                <input
                  type="text"
                  value={activeProject.slug}
                  onChange={(e) => {
                    const rawSlug = e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9-]+/g, "-");
                    const oldSlug = activeProject.slug;
                    updateProject(oldSlug, (p) => ({ ...p, slug: rawSlug }));
                    setEditingSlug(rawSlug);
                  }}
                  onBlur={() => {
                    const cleaned =
                      slugifyFilename(activeProject.slug) ||
                      `project-${Date.now().toString(36)}`;
                    if (cleaned !== activeProject.slug) {
                      const oldSlug = activeProject.slug;
                      updateProject(oldSlug, (p) => ({ ...p, slug: cleaned }));
                      setEditingSlug(cleaned);
                    }
                  }}
                  className={inputCls + " font-mono"}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelCls}>Subtitle / Role</label>
                <input
                  type="text"
                  value={activeProject.subtitle}
                  onChange={(e) =>
                    updateProject(activeProject.slug, (p) => ({
                      ...p,
                      subtitle: e.target.value,
                    }))
                  }
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Category</label>
                <input
                  type="text"
                  value={activeProject.category}
                  onChange={(e) =>
                    updateProject(activeProject.slug, (p) => ({
                      ...p,
                      category: e.target.value,
                    }))
                  }
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Year</label>
                <input
                  type="text"
                  value={activeProject.year}
                  onChange={(e) =>
                    updateProject(activeProject.slug, (p) => ({
                      ...p,
                      year: e.target.value,
                    }))
                  }
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Collection Type</label>
                <select
                  value={activeProject.projectType}
                  onChange={(e) =>
                    updateProject(activeProject.slug, (p) => ({
                      ...p,
                      projectType: e.target.value as "personal" | "volunteering",
                    }))
                  }
                  className={inputCls}
                >
                  <option value="personal" className="bg-[#0d0f15]">
                    Personal Project
                  </option>
                  <option value="volunteering" className="bg-[#0d0f15]">
                    Volunteering Contribution
                  </option>
                </select>
              </div>

              <div>
                <label className={labelCls}>Display Order</label>
                <input
                  type="number"
                  min={1}
                  value={activeProject.order ?? 1}
                  onChange={(e) =>
                    updateProject(activeProject.slug, (p) => ({
                      ...p,
                      order: Number(e.target.value) || 1,
                    }))
                  }
                  className={inputCls}
                />
              </div>
            </div>

            {/* Publication Status & Featured Toggle */}
            <div className="flex flex-wrap items-center gap-3 p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.08]">
              <button
                type="button"
                onClick={() =>
                  updateProject(activeProject.slug, (p) => ({
                    ...p,
                    status: p.status === "draft" ? "published" : "draft",
                  }))
                }
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs uppercase border transition-colors ${
                  activeProject.status === "draft"
                    ? "bg-amber-500/15 border-amber-500/35 text-amber-200"
                    : "bg-accent/15 border-accent/35 text-accent"
                }`}
              >
                {activeProject.status === "draft" ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Draft (Hidden Publicly)</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Published</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  updateProject(activeProject.slug, (p) => ({
                    ...p,
                    featured: !p.featured,
                  }))
                }
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs uppercase border transition-colors ${
                  activeProject.featured
                    ? "bg-amber-400/15 border-amber-400/40 text-amber-300"
                    : "bg-white/[0.04] border-white/[0.10] text-slate-400"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{activeProject.featured ? "Featured" : "Standard"}</span>
              </button>
            </div>

            {/* Cover Thumbnail */}
            <ImagePickerField
              label="Project Thumbnail / Cover Image"
              value={activeProject.coverImage}
              folder="projects"
              preferredSlug={activeProject.slug}
              mediaLibrary={mediaLibrary}
              stagedPreviews={stagedPreviews}
              onChange={(path) =>
                updateProject(activeProject.slug, (p) => ({
                  ...p,
                  coverImage: path,
                }))
              }
              onStageUpload={onStageUpload}
              onNotify={onNotify}
            />

            {/* Additional Gallery Images */}
            <div className="flex flex-col gap-3 pt-2 border-t border-white/[0.07]">
              <div className="flex items-center justify-between">
                <span className={labelCls + " mb-0"}>
                  Additional Project Images ({activeProject.galleryImages?.length ?? 0})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateProject(activeProject.slug, (p) => ({
                      ...p,
                      galleryImages: [...(p.galleryImages || []), ""],
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.10] font-mono text-[11px] text-accent"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Gallery Image
                </button>
              </div>
              {(activeProject.galleryImages || []).map((img, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.07]"
                >
                  <ImagePickerField
                    label={`Gallery Image #${idx + 1}`}
                    value={img}
                    folder="projects"
                    preferredSlug={`${activeProject.slug}-${idx + 1}`}
                    mediaLibrary={mediaLibrary}
                    stagedPreviews={stagedPreviews}
                    onChange={(path) => {
                      updateProject(activeProject.slug, (p) => {
                        const list = [...(p.galleryImages || [])];
                        if (!path) {
                          list.splice(idx, 1);
                        } else {
                          list[idx] = path;
                        }
                        return { ...p, galleryImages: list };
                      });
                    }}
                    onStageUpload={onStageUpload}
                    onNotify={onNotify}
                  />
                </div>
              ))}
            </div>

            {/* Descriptions */}
            <div>
              <label className={labelCls}>Description</label>
              <textarea
                rows={4}
                value={activeProject.description}
                onChange={(e) =>
                  updateProject(activeProject.slug, (p) => ({
                    ...p,
                    description: e.target.value,
                  }))
                }
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Challenge (Optional)</label>
                <textarea
                  rows={3}
                  value={activeProject.challenge || ""}
                  onChange={(e) =>
                    updateProject(activeProject.slug, (p) => ({
                      ...p,
                      challenge: e.target.value,
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Approach / Solution (Optional)</label>
                <textarea
                  rows={3}
                  value={activeProject.solution || ""}
                  onChange={(e) =>
                    updateProject(activeProject.slug, (p) => ({
                      ...p,
                      solution: e.target.value,
                    }))
                  }
                  className={inputCls}
                />
              </div>
            </div>

            {/* Technologies */}
            <div>
              <label className={labelCls}>Technologies / Skills</label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.10] font-mono text-xs text-slate-200"
                  >
                    {tech}
                    <button
                      type="button"
                      onClick={() =>
                        updateProject(activeProject.slug, (p) => ({
                          ...p,
                          technologies: p.technologies.filter((t) => t !== tech),
                        }))
                      }
                      className="text-slate-400 hover:text-rose-300"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add technology (press Enter)..."
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const t = techInput.trim();
                      if (t && !activeProject.technologies.includes(t)) {
                        updateProject(activeProject.slug, (p) => ({
                          ...p,
                          technologies: [...p.technologies, t],
                        }));
                      }
                      setTechInput("");
                    }
                  }}
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => {
                    const t = techInput.trim();
                    if (t && !activeProject.technologies.includes(t)) {
                      updateProject(activeProject.slug, (p) => ({
                        ...p,
                        technologies: [...p.technologies, t],
                      }));
                    }
                    setTechInput("");
                  }}
                  className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] font-mono text-xs text-white"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <label className={labelCls}>Key Features / Contributions</label>
              <ul className="flex flex-col gap-1.5 mb-2">
                {(activeProject.keyFeatures || []).map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] text-xs text-slate-200"
                  >
                    <span>{feat}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateProject(activeProject.slug, (p) => ({
                          ...p,
                          keyFeatures: (p.keyFeatures || []).filter(
                            (_, i) => i !== idx
                          ),
                        }))
                      }
                      className="text-slate-400 hover:text-rose-300"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add a key feature or contribution..."
                  value={featureInput}
                  onChange={(e) => setFeatureInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const f = featureInput.trim();
                      if (f) {
                        updateProject(activeProject.slug, (p) => ({
                          ...p,
                          keyFeatures: [...(p.keyFeatures || []), f],
                        }));
                      }
                      setFeatureInput("");
                    }
                  }}
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => {
                    const f = featureInput.trim();
                    if (f) {
                      updateProject(activeProject.slug, (p) => ({
                        ...p,
                        keyFeatures: [...(p.keyFeatures || []), f],
                      }));
                    }
                    setFeatureInput("");
                  }}
                  className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] font-mono text-xs text-white"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>GitHub Repository URL</label>
                <input
                  type="url"
                  placeholder="https://github.com/..."
                  value={activeProject.githubUrl || ""}
                  onChange={(e) =>
                    updateProject(activeProject.slug, (p) => ({
                      ...p,
                      githubUrl: e.target.value,
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Live Demo / Event Gallery URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={activeProject.liveUrl || ""}
                  onChange={(e) =>
                    updateProject(activeProject.slug, (p) => ({
                      ...p,
                      liveUrl: e.target.value,
                    }))
                  }
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Project?"
        description={`Are you sure you want to delete "${deleteTarget?.title}"? You can still cancel before publishing to GitHub.`}
        confirmLabel="Delete Project"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
