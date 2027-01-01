"use client";

import React, { useState } from "react";
import { Plus, Trash2, Star } from "lucide-react";
import type { SkillCategory, SkillsContent } from "@/types/portfolio";
import { slugifyFilename } from "@/lib/image-optimizer";
import { ConfirmDialog } from "../ConfirmDialog";

interface SkillsEditorProps {
  value: SkillsContent;
  onChange: (next: SkillsContent) => void;
}

const inputCls =
  "w-full px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.11] text-sm text-white placeholder-slate-500 focus:border-accent transition-colors";
const labelCls =
  "block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5";

const ICON_OPTIONS = [
  "code",
  "shield",
  "wrench",
  "users",
  "terminal",
  "cpu",
  "globe",
  "lock",
  "database",
  "layers",
];

export const SkillsEditor: React.FC<SkillsEditorProps> = ({
  value,
  onChange,
}) => {
  const [tickerInput, setTickerInput] = useState("");
  const [deleteCat, setDeleteCat] = useState<SkillCategory | null>(null);

  const updateCategory = (
    id: string,
    updater: (cat: SkillCategory) => SkillCategory
  ) => {
    onChange({
      ...value,
      categories: value.categories.map((cat) =>
        cat.id === id ? updater(cat) : cat
      ),
    });
  };

  const addCategory = () => {
    const id = `category-${Date.now().toString(36)}`;
    onChange({
      ...value,
      categories: [
        ...value.categories,
        {
          id,
          title: "New Skill Category",
          subtitle: "Describe this discipline",
          icon: "terminal",
          skills: [],
        },
      ],
    });
  };

  return (
    <div className="flex flex-col gap-6">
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

      {/* Categories Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-white">
          Skill Categories ({value.categories.length})
        </h2>
        <button
          type="button"
          onClick={addCategory}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent hover:bg-[#7af2df] text-[#08090b] font-mono text-xs font-semibold uppercase tracking-wider"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {value.categories.map((cat) => (
          <div
            key={cat.id}
            className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] p-5 flex flex-col gap-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Category Title</label>
                  <input
                    type="text"
                    value={cat.title}
                    onChange={(e) =>
                      updateCategory(cat.id, (c) => ({
                        ...c,
                        title: e.target.value,
                        id:
                          c.id.startsWith("category-") && e.target.value.trim()
                            ? slugifyFilename(e.target.value)
                            : c.id,
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Icon</label>
                  <select
                    value={cat.icon || "terminal"}
                    onChange={(e) =>
                      updateCategory(cat.id, (c) => ({
                        ...c,
                        icon: e.target.value,
                      }))
                    }
                    className={inputCls}
                  >
                    {ICON_OPTIONS.map((iconName) => (
                      <option key={iconName} value={iconName} className="bg-[#0d0f15]">
                        {iconName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDeleteCat(cat)}
                aria-label={`Delete category ${cat.title}`}
                className="mt-6 p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/25"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className={labelCls}>Category Description</label>
              <input
                type="text"
                value={cat.subtitle}
                onChange={(e) =>
                  updateCategory(cat.id, (c) => ({
                    ...c,
                    subtitle: e.target.value,
                  }))
                }
                className={inputCls}
              />
            </div>

            {/* Individual Skills */}
            <div className="flex flex-col gap-2 pt-3 border-t border-white/[0.07]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Skills ({cat.skills.length})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateCategory(cat.id, (c) => ({
                      ...c,
                      skills: [
                        ...c.skills,
                        { name: "", description: "", highlight: false },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] font-mono text-[11px] text-accent"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Skill
                </button>
              </div>

              {cat.skills.map((skill, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.07] flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Skill name"
                      value={skill.name}
                      onChange={(e) =>
                        updateCategory(cat.id, (c) => {
                          const next = [...c.skills];
                          next[idx] = { ...next[idx], name: e.target.value };
                          return { ...c, skills: next };
                        })
                      }
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateCategory(cat.id, (c) => {
                          const next = [...c.skills];
                          next[idx] = {
                            ...next[idx],
                            highlight: !next[idx].highlight,
                          };
                          return { ...c, skills: next };
                        })
                      }
                      title="Toggle highlight"
                      className={`p-2 rounded-lg border transition-colors ${
                        skill.highlight
                          ? "bg-accent/15 border-accent/40 text-accent"
                          : "bg-white/[0.04] border-white/[0.08] text-slate-500"
                      }`}
                    >
                      <Star className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateCategory(cat.id, (c) => ({
                          ...c,
                          skills: c.skills.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label="Remove skill"
                      className="p-2 rounded-lg text-rose-300 hover:bg-rose-500/15"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <input
                    type="text"
                    placeholder="Optional short description or tooltip..."
                    value={skill.description || ""}
                    onChange={(e) =>
                      updateCategory(cat.id, (c) => {
                        const next = [...c.skills];
                        next[idx] = {
                          ...next[idx],
                          description: e.target.value,
                        };
                        return { ...c, skills: next };
                      })
                    }
                    className={inputCls + " text-xs"}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Marquee Ticker Skills */}
      <div className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] p-5 flex flex-col gap-3">
        <span className={labelCls + " mb-0"}>Scrolling Focus Ticker Items</span>
        <div className="flex flex-wrap gap-2">
          {value.tickerSkills.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.05] border border-white/[0.10] font-mono text-xs text-slate-200"
            >
              {item}
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...value,
                    tickerSkills: value.tickerSkills.filter((t) => t !== item),
                  })
                }
                className="text-slate-400 hover:text-rose-300"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2 max-w-md">
          <input
            type="text"
            placeholder="Add ticker skill..."
            value={tickerInput}
            onChange={(e) => setTickerInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                const t = tickerInput.trim();
                if (t && !value.tickerSkills.includes(t)) {
                  onChange({ ...value, tickerSkills: [...value.tickerSkills, t] });
                }
                setTickerInput("");
              }
            }}
            className={inputCls}
          />
          <button
            type="button"
            onClick={() => {
              const t = tickerInput.trim();
              if (t && !value.tickerSkills.includes(t)) {
                onChange({ ...value, tickerSkills: [...value.tickerSkills, t] });
              }
              setTickerInput("");
            }}
            className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] font-mono text-xs text-white"
          >
            Add
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteCat}
        title="Delete Skill Category?"
        description={`Remove "${deleteCat?.title}" and its ${deleteCat?.skills.length ?? 0} skill entries?`}
        confirmLabel="Delete Category"
        onConfirm={() => {
          if (!deleteCat) return;
          onChange({
            ...value,
            categories: value.categories.filter((c) => c.id !== deleteCat.id),
          });
          setDeleteCat(null);
        }}
        onCancel={() => setDeleteCat(null)}
      />
    </div>
  );
};
