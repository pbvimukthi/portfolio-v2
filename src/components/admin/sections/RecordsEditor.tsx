"use client";

import React, { useState } from "react";
import { Plus, Trash2, Eye, EyeOff, Search } from "lucide-react";
import type {
  AchievementItem,
  AchievementsContent,
  CertificationItem,
  CertificationsContent,
  EducationContent,
  EducationItem,
  ExperienceContent,
  ExperienceItem,
} from "@/types/portfolio";
import type { MediaAsset, StagedUpload } from "@/lib/github-cms";
import { ImagePickerField } from "../ImagePickerField";
import { ConfirmDialog } from "../ConfirmDialog";

const inputCls =
  "w-full px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.11] text-sm text-white placeholder-slate-500 focus:border-accent transition-colors";
const labelCls =
  "block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5";

/* ===================================================================== */
/* EXPERIENCE EDITOR                                                     */
/* ===================================================================== */

export const ExperienceEditor: React.FC<{
  value: ExperienceContent;
  onChange: (next: ExperienceContent) => void;
}> = ({ value, onChange }) => {
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<ExperienceItem | null>(null);

  const add = () => {
    const item: ExperienceItem = {
      id: `exp-${Date.now().toString(36)}`,
      position: "New Role",
      organization: "",
      description: "",
      startDate: String(new Date().getFullYear()),
      endDate: "Present",
      tags: [],
      status: "draft",
    };
    onChange({ ...value, items: [item, ...value.items] });
  };

  const update = (id: string, patch: Partial<ExperienceItem>) => {
    onChange({
      ...value,
      items: value.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    });
  };

  const visible = value.items.filter((i) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      i.position.toLowerCase().includes(q) ||
      i.organization.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Filter experience..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#0d0f15] border border-white/[0.10] text-sm text-white placeholder-slate-500"
          />
        </div>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent hover:bg-[#7af2df] text-[#08090b] font-mono text-xs font-semibold uppercase tracking-wider"
        >
          <Plus className="w-4 h-4" /> Add Experience
        </button>
      </div>

      {visible.length === 0 && (
        <div className="p-10 rounded-2xl bg-[#0d0f15] border border-white/[0.08] text-center text-sm text-slate-400">
          No experience entries yet. Click{" "}
          <span className="text-accent font-mono">Add Experience</span> to create
          your first role (published roles automatically appear on your homepage
          Journey timeline).
        </div>
      )}

      {visible.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                update(item.id, {
                  status: item.status === "draft" ? "published" : "draft",
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-[11px] uppercase border ${
                item.status === "draft"
                  ? "bg-amber-500/15 border-amber-500/35 text-amber-200"
                  : "bg-accent/15 border-accent/35 text-accent"
              }`}
            >
              {item.status === "draft" ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" /> Draft
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" /> Published
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDeleteTarget(item)}
              aria-label={`Delete ${item.position}`}
              className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Position / Role</label>
              <input
                type="text"
                value={item.position}
                onChange={(e) => update(item.id, { position: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Organization</label>
              <input
                type="text"
                value={item.organization}
                onChange={(e) =>
                  update(item.id, { organization: e.target.value })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Start Date</label>
              <input
                type="text"
                placeholder="e.g. Jan 2026"
                value={item.startDate}
                onChange={(e) => update(item.id, { startDate: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>End Date</label>
              <input
                type="text"
                placeholder="e.g. Present"
                value={item.endDate}
                onChange={(e) => update(item.id, { endDate: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Description</label>
            <textarea
              rows={3}
              value={item.description}
              onChange={(e) => update(item.id, { description: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Tags (comma-separated)</label>
            <input
              type="text"
              value={(item.tags || []).join(", ")}
              onChange={(e) =>
                update(item.id, {
                  tags: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className={inputCls}
            />
          </div>
        </div>
      ))}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Experience Entry?"
        description={`Remove "${deleteTarget?.position}" at ${deleteTarget?.organization || "this organization"}?`}
        confirmLabel="Delete"
        onConfirm={() => {
          if (!deleteTarget) return;
          onChange({
            ...value,
            items: value.items.filter((i) => i.id !== deleteTarget.id),
          });
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

/* ===================================================================== */
/* EDUCATION EDITOR                                                      */
/* ===================================================================== */

export const EducationEditor: React.FC<{
  value: EducationContent;
  onChange: (next: EducationContent) => void;
}> = ({ value, onChange }) => {
  const [deleteTarget, setDeleteTarget] = useState<EducationItem | null>(null);

  const add = () => {
    const item: EducationItem = {
      id: `edu-${Date.now().toString(36)}`,
      institution: "",
      qualification: "New Qualification",
      subtitle: "",
      description: "",
      startDate: String(new Date().getFullYear()),
      endDate: "",
      period: String(new Date().getFullYear()),
      year: String(new Date().getFullYear()),
      tags: [],
      status: "draft",
    };
    onChange({ ...value, items: [...value.items, item] });
  };

  const update = (id: string, patch: Partial<EducationItem>) => {
    onChange({
      ...value,
      items: value.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-400">
          Published education records appear chronologically inside your Journey timeline.
        </p>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent hover:bg-[#7af2df] text-[#08090b] font-mono text-xs font-semibold uppercase tracking-wider"
        >
          <Plus className="w-4 h-4" /> Add Education
        </button>
      </div>

      {value.items.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() =>
                update(item.id, {
                  status: item.status === "draft" ? "published" : "draft",
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-[11px] uppercase border ${
                item.status === "draft"
                  ? "bg-amber-500/15 border-amber-500/35 text-amber-200"
                  : "bg-accent/15 border-accent/35 text-accent"
              }`}
            >
              {item.status === "draft" ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" /> Draft
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" /> Published
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDeleteTarget(item)}
              aria-label={`Delete ${item.qualification}`}
              className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Qualification / Milestone Title</label>
              <input
                type="text"
                value={item.qualification}
                onChange={(e) =>
                  update(item.id, { qualification: e.target.value })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Institution / Subtitle</label>
              <input
                type="text"
                value={item.subtitle || item.institution}
                onChange={(e) =>
                  update(item.id, {
                    institution: e.target.value,
                    subtitle: e.target.value,
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Start Date</label>
              <input
                type="text"
                value={item.startDate}
                onChange={(e) =>
                  update(item.id, {
                    startDate: e.target.value,
                    period: item.endDate
                      ? `${e.target.value} – ${item.endDate}`
                      : e.target.value,
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>End Date / Period</label>
              <input
                type="text"
                placeholder="e.g. PRESENT or 2024"
                value={item.endDate}
                onChange={(e) =>
                  update(item.id, {
                    endDate: e.target.value,
                    period: e.target.value
                      ? `${item.startDate} – ${e.target.value}`
                      : item.startDate,
                  })
                }
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Description</label>
            <textarea
              rows={3}
              value={item.description}
              onChange={(e) => update(item.id, { description: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Tags (comma-separated)</label>
            <input
              type="text"
              value={(item.tags || []).join(", ")}
              onChange={(e) =>
                update(item.id, {
                  tags: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className={inputCls}
            />
          </div>
        </div>
      ))}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Education Entry?"
        description={`Remove "${deleteTarget?.qualification}"?`}
        confirmLabel="Delete"
        onConfirm={() => {
          if (!deleteTarget) return;
          onChange({
            ...value,
            items: value.items.filter((i) => i.id !== deleteTarget.id),
          });
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

/* ===================================================================== */
/* CERTIFICATIONS EDITOR                                                 */
/* ===================================================================== */

export const CertificationsEditor: React.FC<{
  value: CertificationsContent;
  mediaLibrary: MediaAsset[];
  stagedPreviews: Record<string, string>;
  onChange: (next: CertificationsContent) => void;
  onStageUpload: (upload: StagedUpload) => void;
  onNotify: (type: "success" | "error", msg: string) => void;
}> = ({
  value,
  mediaLibrary,
  stagedPreviews,
  onChange,
  onStageUpload,
  onNotify,
}) => {
  const [deleteTarget, setDeleteTarget] = useState<CertificationItem | null>(
    null
  );

  const add = () => {
    const item: CertificationItem = {
      id: `cert-${Date.now().toString(36)}`,
      name: "New Certification",
      issuer: "",
      issueDate: String(new Date().getFullYear()),
      credentialUrl: "",
      image: "",
      status: "draft",
    };
    onChange({ ...value, items: [item, ...value.items] });
  };

  const update = (id: string, patch: Partial<CertificationItem>) => {
    onChange({
      ...value,
      items: value.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-400">
          Published certifications appear in a dedicated Credentials showcase beneath your Journey section.
        </p>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent hover:bg-[#7af2df] text-[#08090b] font-mono text-xs font-semibold uppercase tracking-wider"
        >
          <Plus className="w-4 h-4" /> Add Certification
        </button>
      </div>

      {value.items.length === 0 && (
        <div className="p-10 rounded-2xl bg-[#0d0f15] border border-white/[0.08] text-center text-sm text-slate-400">
          No certifications added yet. Click{" "}
          <span className="text-accent font-mono">Add Certification</span> to add
          courses, badges, or verified credentials.
        </div>
      )}

      {value.items.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() =>
                update(item.id, {
                  status: item.status === "draft" ? "published" : "draft",
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-[11px] uppercase border ${
                item.status === "draft"
                  ? "bg-amber-500/15 border-amber-500/35 text-amber-200"
                  : "bg-accent/15 border-accent/35 text-accent"
              }`}
            >
              {item.status === "draft" ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" /> Draft
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" /> Published
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDeleteTarget(item)}
              aria-label={`Delete ${item.name}`}
              className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Certificate Name</label>
              <input
                type="text"
                value={item.name}
                onChange={(e) => update(item.id, { name: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Issuing Organization</label>
              <input
                type="text"
                value={item.issuer}
                onChange={(e) => update(item.id, { issuer: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Issue Date</label>
              <input
                type="text"
                placeholder="e.g. Oct 2026"
                value={item.issueDate}
                onChange={(e) => update(item.id, { issueDate: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Credential Verification URL</label>
              <input
                type="url"
                placeholder="https://..."
                value={item.credentialUrl || ""}
                onChange={(e) =>
                  update(item.id, { credentialUrl: e.target.value })
                }
                className={inputCls}
              />
            </div>
          </div>

          <ImagePickerField
            label="Certificate Image (Optional)"
            value={item.image || ""}
            folder="certifications"
            preferredSlug={item.name}
            mediaLibrary={mediaLibrary}
            stagedPreviews={stagedPreviews}
            onChange={(path) => update(item.id, { image: path })}
            onStageUpload={onStageUpload}
            onNotify={onNotify}
          />
        </div>
      ))}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Certification?"
        description={`Remove "${deleteTarget?.name}"?`}
        confirmLabel="Delete"
        onConfirm={() => {
          if (!deleteTarget) return;
          onChange({
            ...value,
            items: value.items.filter((i) => i.id !== deleteTarget.id),
          });
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

/* ===================================================================== */
/* ACHIEVEMENTS EDITOR                                                   */
/* ===================================================================== */

export const AchievementsEditor: React.FC<{
  value: AchievementsContent;
  mediaLibrary: MediaAsset[];
  stagedPreviews: Record<string, string>;
  onChange: (next: AchievementsContent) => void;
  onStageUpload: (upload: StagedUpload) => void;
  onNotify: (type: "success" | "error", msg: string) => void;
}> = ({
  value,
  mediaLibrary,
  stagedPreviews,
  onChange,
  onStageUpload,
  onNotify,
}) => {
  const [deleteTarget, setDeleteTarget] = useState<AchievementItem | null>(
    null
  );

  const add = () => {
    const item: AchievementItem = {
      id: `ach-${Date.now().toString(36)}`,
      title: "New Achievement",
      subtitle: "",
      description: "",
      date: String(new Date().getFullYear()),
      year: String(new Date().getFullYear()),
      link: "",
      image: "",
      tags: [],
      status: "draft",
    };
    onChange({ ...value, items: [...value.items, item] });
  };

  const update = (id: string, patch: Partial<AchievementItem>) => {
    onChange({
      ...value,
      items: value.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-400">
          Published achievements appear in your chronological Journey timeline.
        </p>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent hover:bg-[#7af2df] text-[#08090b] font-mono text-xs font-semibold uppercase tracking-wider"
        >
          <Plus className="w-4 h-4" /> Add Achievement
        </button>
      </div>

      {value.items.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() =>
                update(item.id, {
                  status: item.status === "draft" ? "published" : "draft",
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-[11px] uppercase border ${
                item.status === "draft"
                  ? "bg-amber-500/15 border-amber-500/35 text-amber-200"
                  : "bg-accent/15 border-accent/35 text-accent"
              }`}
            >
              {item.status === "draft" ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" /> Draft
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" /> Published
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDeleteTarget(item)}
              aria-label={`Delete ${item.title}`}
              className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Achievement Title</label>
              <input
                type="text"
                value={item.title}
                onChange={(e) => update(item.id, { title: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Subtitle / Organization</label>
              <input
                type="text"
                value={item.subtitle || ""}
                onChange={(e) => update(item.id, { subtitle: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Date / Year</label>
              <input
                type="text"
                value={item.date}
                onChange={(e) =>
                  update(item.id, { date: e.target.value, year: e.target.value })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Supporting Link (Optional)</label>
              <input
                type="url"
                placeholder="https://..."
                value={item.link || ""}
                onChange={(e) => update(item.id, { link: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Description</label>
            <textarea
              rows={3}
              value={item.description}
              onChange={(e) => update(item.id, { description: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Tags (comma-separated)</label>
            <input
              type="text"
              value={(item.tags || []).join(", ")}
              onChange={(e) =>
                update(item.id, {
                  tags: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className={inputCls}
            />
          </div>

          <ImagePickerField
            label="Supporting Image (Optional)"
            value={item.image || ""}
            folder="achievements"
            preferredSlug={item.title}
            mediaLibrary={mediaLibrary}
            stagedPreviews={stagedPreviews}
            onChange={(path) => update(item.id, { image: path })}
            onStageUpload={onStageUpload}
            onNotify={onNotify}
          />
        </div>
      ))}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Achievement?"
        description={`Remove "${deleteTarget?.title}"?`}
        confirmLabel="Delete"
        onConfirm={() => {
          if (!deleteTarget) return;
          onChange({
            ...value,
            items: value.items.filter((i) => i.id !== deleteTarget.id),
          });
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
