"use client";

import React, { useRef, useState } from "react";
import {
  Upload,
  Image as ImageIcon,
  Trash2,
  FolderOpen,
  X,
  Check,
  Loader2,
} from "lucide-react";
import type { MediaAsset, StagedUpload } from "@/lib/github-cms";
import {
  formatBytes,
  optimizeImageForUpload,
} from "@/lib/image-optimizer";

interface ImagePickerFieldProps {
  label: string;
  value: string;
  folder: "root" | "projects" | "certifications" | "achievements";
  preferredSlug?: string;
  mediaLibrary: MediaAsset[];
  stagedPreviews: Record<string, string>;
  onChange: (publicPath: string) => void;
  onStageUpload: (upload: StagedUpload) => void;
  onNotify: (type: "success" | "error", msg: string) => void;
}

export const ImagePickerField: React.FC<ImagePickerFieldProps> = ({
  label,
  value,
  folder,
  preferredSlug,
  mediaLibrary,
  stagedPreviews,
  onChange,
  onStageUpload,
  onNotify,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerQuery, setPickerQuery] = useState("");

  const resolvePreview = (path: string): string => {
    if (!path) return "";
    if (stagedPreviews[path]) return stagedPreviews[path];
    const fromLib = mediaLibrary.find((m) => m.publicPath === path);
    if (fromLib) return fromLib.previewUrl;
    return path;
  };

  const handleFile = async (file: File) => {
    setUploading(true);
    setProgress(10);
    try {
      const result = await optimizeImageForUpload(
        file,
        folder,
        preferredSlug,
        (pct) => setProgress(pct)
      );

      onStageUpload({
        repoPath: result.repoPath,
        publicPath: result.publicPath,
        base64: result.base64,
        previewUrl: result.previewUrl,
        size: result.optimizedBytes,
        folder: result.folder,
        name: result.name,
      });

      onChange(result.publicPath);
      const savedPct = Math.max(
        0,
        Math.round((1 - result.optimizedBytes / result.originalBytes) * 100)
      );
      onNotify(
        "success",
        `Optimized to WebP (${formatBytes(result.originalBytes)} → ${formatBytes(
          result.optimizedBytes
        )}${savedPct > 0 ? `, -${savedPct}%` : ""}) and staged at ${
          result.publicPath
        }`
      );
    } catch (err) {
      onNotify(
        "error",
        err instanceof Error ? err.message : "Image upload failed."
      );
    } finally {
      setUploading(false);
      setTimeout(() => setProgress(0), 400);
    }
  };

  const previewSrc = resolvePreview(value);
  const filteredMedia = mediaLibrary.filter((item) => {
    const q = pickerQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.publicPath.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-300">
          {label}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.10] border border-white/[0.10] text-[11px] font-mono text-slate-200 transition-colors"
          >
            <FolderOpen className="w-3.5 h-3.5 text-accent" />
            <span>Media Library</span>
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-[11px] font-mono text-rose-300 transition-colors"
            >
              <Trash2 className="w-3 h-3" />
              <span>Remove</span>
            </button>
          )}
        </div>
      </div>

      {/* Drag-and-drop & Preview Area */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const file = e.dataTransfer.files?.[0];
          if (file) void handleFile(file);
        }}
        className={`relative rounded-xl border border-dashed p-4 transition-colors ${
          dragging
            ? "border-accent bg-accent/10"
            : "border-white/[0.14] bg-white/[0.02] hover:border-white/[0.26]"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/avif"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void handleFile(file);
            e.target.value = "";
          }}
        />

        {previewSrc ? (
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewSrc}
              alt={label}
              className="w-full sm:w-44 h-28 object-cover rounded-lg border border-white/[0.10] bg-black/50 flex-shrink-0"
            />
            <div className="flex-1 min-w-0 w-full flex flex-col gap-2">
              <p className="font-mono text-xs text-slate-300 truncate">
                {value}
              </p>
              <p className="text-[11px] text-slate-500">
                Drop a new image here or click Replace to auto-optimize to WebP.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] text-xs font-mono text-white transition-colors"
                >
                  <Upload className="w-3.5 h-3.5 text-accent" />
                  <span>Replace Image</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="w-full py-5 flex flex-col items-center justify-center gap-2 text-center"
          >
            {uploading ? (
              <Loader2 className="w-6 h-6 text-accent animate-spin" />
            ) : (
              <Upload className="w-6 h-6 text-accent" />
            )}
            <span className="text-xs font-medium text-slate-200">
              {uploading
                ? `Optimizing to WebP... ${progress}%`
                : "Drag & drop an image here, or click to upload"}
            </span>
            <span className="text-[11px] font-mono text-slate-500">
              PNG, JPG, WebP or AVIF • Max 10 MB • Auto-converted to WebP
            </span>
          </button>
        )}

        {uploading && (
          <div className="mt-3 h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Media Library Modal Picker */}
      {pickerOpen && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-3xl max-h-[82vh] flex flex-col rounded-2xl bg-[#0d0f15] border border-white/[0.14] shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/[0.09]">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-accent" />
                <h3 className="font-mono text-xs uppercase tracking-widest text-white">
                  Choose from Media Library ({mediaLibrary.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                aria-label="Close media picker"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 border-b border-white/[0.07]">
              <input
                type="search"
                value={pickerQuery}
                onChange={(e) => setPickerQuery(e.target.value)}
                placeholder="Filter media by filename or folder..."
                className="w-full px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.10] text-sm text-white placeholder-slate-500"
              />
            </div>

            <div className="p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredMedia.map((item) => {
                const selected = item.publicPath === value;
                return (
                  <button
                    key={item.publicPath}
                    type="button"
                    onClick={() => {
                      onChange(item.publicPath);
                      setPickerOpen(false);
                    }}
                    className={`group text-left rounded-xl border overflow-hidden transition-colors ${
                      selected
                        ? "border-accent bg-accent/10"
                        : "border-white/[0.09] bg-white/[0.02] hover:border-white/[0.24]"
                    }`}
                  >
                    <div className="relative aspect-[16/10] bg-black/50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={stagedPreviews[item.publicPath] || item.previewUrl}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      {selected && (
                        <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-accent text-[#08090b] flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                    <div className="p-2.5">
                      <p className="font-mono text-[11px] text-white truncate">
                        {item.name}
                      </p>
                      <p className="font-mono text-[10px] text-slate-500 mt-0.5">
                        {item.folder} • {formatBytes(item.size)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
