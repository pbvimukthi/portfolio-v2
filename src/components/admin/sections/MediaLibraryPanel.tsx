"use client";

import React, { useRef, useState } from "react";
import { Upload, Copy, Trash2, Search, Loader2, Check } from "lucide-react";
import type { MediaAsset, StagedUpload } from "@/lib/github-cms";
import {
  formatBytes,
  optimizeImageForUpload,
} from "@/lib/image-optimizer";
import { ConfirmDialog } from "../ConfirmDialog";

interface MediaLibraryPanelProps {
  media: MediaAsset[];
  stagedPreviews: Record<string, string>;
  stagedDeletions: string[];
  onStageUpload: (upload: StagedUpload) => void;
  onStageDelete: (repoPath: string) => void;
  onNotify: (type: "success" | "error", msg: string) => void;
}

export const MediaLibraryPanel: React.FC<MediaLibraryPanelProps> = ({
  media,
  stagedPreviews,
  stagedDeletions,
  onStageUpload,
  onStageDelete,
  onNotify,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [folder, setFolder] = useState<
    "all" | "root" | "projects" | "certifications" | "achievements"
  >("all");
  const [uploadFolder, setUploadFolder] = useState<
    "root" | "projects" | "certifications" | "achievements"
  >("projects");
  const [search, setSearch] = useState("");
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MediaAsset | null>(null);

  const visibleMedia = media.filter((item) => {
    if (stagedDeletions.includes(item.repoPath)) return false;
    if (folder !== "all" && item.folder !== folder) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.publicPath.toLowerCase().includes(q)
    );
  });

  const handleFiles = async (files: FileList | File[]) => {
    const list = Array.from(files);
    if (list.length === 0) return;
    setUploading(true);
    let okCount = 0;

    for (const file of list) {
      try {
        const result = await optimizeImageForUpload(file, uploadFolder);
        onStageUpload({
          repoPath: result.repoPath,
          publicPath: result.publicPath,
          base64: result.base64,
          previewUrl: result.previewUrl,
          size: result.optimizedBytes,
          folder: result.folder,
          name: result.name,
        });
        okCount++;
      } catch (err) {
        onNotify(
          "error",
          `${file.name}: ${
            err instanceof Error ? err.message : "Upload failed"
          }`
        );
      }
    }

    if (okCount > 0) {
      onNotify(
        "success",
        `Optimized ${okCount} image(s) to WebP and staged for publish.`
      );
    }
    setUploading(false);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Batch Drag-and-Drop WebP Uploader */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files?.length) {
            void handleFiles(e.dataTransfer.files);
          }
        }}
        className={`rounded-2xl border border-dashed p-6 transition-colors ${
          dragging
            ? "border-accent bg-accent/10"
            : "border-white/[0.15] bg-[#0d0f15]"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/png,image/jpeg,image/webp,image/avif"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) {
              void handleFiles(e.target.files);
            }
            e.target.value = "";
          }}
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center flex-shrink-0">
              {uploading ? (
                <Loader2 className="w-5 h-5 text-accent animate-spin" />
              ) : (
                <Upload className="w-5 h-5 text-accent" />
              )}
            </span>
            <div>
              <h2 className="text-base font-bold text-white">
                Upload &amp; Auto-Optimize to WebP
              </h2>
              <p className="text-xs text-slate-400">
                Drag and drop images here. Files are validated, resized (max
                1600px), converted to WebP, and stored under{" "}
                <code className="text-slate-200">public/images/</code>.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-shrink-0">
            <select
              value={uploadFolder}
              onChange={(e) =>
                setUploadFolder(
                  e.target.value as
                    | "root"
                    | "projects"
                    | "certifications"
                    | "achievements"
                )
              }
              aria-label="Target upload folder"
              className="px-3 py-2 rounded-xl bg-white/[0.05] border border-white/[0.12] font-mono text-xs text-white"
            >
              <option value="projects" className="bg-[#0d0f15]">
                /images/projects
              </option>
              <option value="certifications" className="bg-[#0d0f15]">
                /images/certifications
              </option>
              <option value="achievements" className="bg-[#0d0f15]">
                /images/achievements
              </option>
              <option value="root" className="bg-[#0d0f15]">
                /images (root)
              </option>
            </select>

            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="px-4 py-2 rounded-xl bg-accent hover:bg-[#7af2df] text-[#08090b] font-mono text-xs font-semibold uppercase tracking-wider disabled:opacity-50"
            >
              Select Files
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            ["all", "projects", "certifications", "achievements", "root"] as const
          ).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFolder(f)}
              className={`px-3 py-1.5 rounded-xl font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                folder === f
                  ? "bg-white/[0.11] text-white border-white/[0.20]"
                  : "bg-white/[0.03] text-slate-400 border-white/[0.07] hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Search media..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#0d0f15] border border-white/[0.10] text-sm text-white placeholder-slate-500"
          />
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {visibleMedia.map((item) => {
          const src = stagedPreviews[item.publicPath] || item.previewUrl;
          return (
            <div
              key={item.repoPath}
              className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-black/60">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                {item.staged && (
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-accent text-[#08090b] font-mono text-[10px] font-semibold uppercase">
                    Staged WebP
                  </span>
                )}
              </div>

              <div className="p-3.5 flex flex-col gap-2.5 flex-1 justify-between">
                <div>
                  <p className="font-mono text-xs text-white truncate">
                    {item.name}
                  </p>
                  <p className="font-mono text-[10px] text-slate-500 truncate mt-0.5">
                    {item.publicPath} • {formatBytes(item.size)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard.writeText(item.publicPath);
                      setCopiedPath(item.publicPath);
                      setTimeout(() => setCopiedPath(null), 1500);
                    }}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-300 hover:text-accent transition-colors"
                  >
                    {copiedPath === item.publicPath ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-accent" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Path</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    aria-label={`Delete ${item.name}`}
                    className="p-1.5 rounded-lg text-rose-300 hover:bg-rose-500/15 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Media File?"
        description={`Stage deletion of ${deleteTarget?.repoPath}? Make sure no project or profile entry still references it before publishing.`}
        confirmLabel="Stage Deletion"
        onConfirm={() => {
          if (!deleteTarget) return;
          onStageDelete(deleteTarget.repoPath);
          onNotify("success", `Staged deletion of ${deleteTarget.name}.`);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
