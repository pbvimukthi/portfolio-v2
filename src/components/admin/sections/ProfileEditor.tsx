"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { ProfileContent } from "@/types/portfolio";
import type { MediaAsset, StagedUpload } from "@/lib/github-cms";
import { ImagePickerField } from "../ImagePickerField";

interface ProfileEditorProps {
  value: ProfileContent;
  mediaLibrary: MediaAsset[];
  stagedPreviews: Record<string, string>;
  onChange: (next: ProfileContent) => void;
  onStageUpload: (upload: StagedUpload) => void;
  onNotify: (type: "success" | "error", msg: string) => void;
}

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.11] text-sm text-white placeholder-slate-500 focus:border-accent transition-colors";
const labelCls =
  "block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5";

export const ProfileEditor: React.FC<ProfileEditorProps> = ({
  value,
  mediaLibrary,
  stagedPreviews,
  onChange,
  onStageUpload,
  onNotify,
}) => {
  const [newInterest, setNewInterest] = useState("");

  const updatePersonal = <K extends keyof ProfileContent["personal"]>(
    key: K,
    val: ProfileContent["personal"][K]
  ) => {
    onChange({
      ...value,
      personal: { ...value.personal, [key]: val },
    });
  };

  const updateAbout = <K extends keyof ProfileContent["about"]>(
    key: K,
    val: ProfileContent["about"][K]
  ) => {
    onChange({
      ...value,
      about: { ...value.about, [key]: val },
    });
  };

  const addInterest = () => {
    const trimmed = newInterest.trim();
    if (!trimmed) return;
    if (!value.about.interests.includes(trimmed)) {
      updateAbout("interests", [...value.about.interests, trimmed]);
    }
    setNewInterest("");
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Personal Identity */}
      <section className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] p-6 flex flex-col gap-5">
        <div>
          <h2 className="text-lg font-bold text-white">Personal Identity &amp; Hero</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Controls your display name, hero role badge, portrait image, and SEO summary.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>First Name (Hero Headline)</label>
            <input
              type="text"
              value={value.personal.firstName}
              onChange={(e) => updatePersonal("firstName", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Last Name</label>
            <input
              type="text"
              value={value.personal.lastName}
              onChange={(e) => updatePersonal("lastName", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Monogram</label>
            <input
              type="text"
              value={value.personal.monogram}
              onChange={(e) => updatePersonal("monogram", e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Full Name</label>
            <input
              type="text"
              value={value.personal.fullName}
              onChange={(e) => updatePersonal("fullName", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Primary Role / Title</label>
            <input
              type="text"
              value={value.personal.role}
              onChange={(e) => updatePersonal("role", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Availability Status</label>
            <input
              type="text"
              value={value.personal.status}
              onChange={(e) => updatePersonal("status", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Location</label>
            <input
              type="text"
              value={value.personal.location}
              onChange={(e) => updatePersonal("location", e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Hero Left Tagline (Identity)</label>
            <input
              type="text"
              value={value.personal.heroTaglineLeft}
              onChange={(e) => updatePersonal("heroTaglineLeft", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Hero Right Tagline (Focus)</label>
            <input
              type="text"
              value={value.personal.heroTaglineRight}
              onChange={(e) => updatePersonal("heroTaglineRight", e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Short Bio (SEO &amp; OpenGraph)</label>
          <textarea
            rows={2}
            value={value.personal.bioShort}
            onChange={(e) => updatePersonal("bioShort", e.target.value)}
            className={inputCls}
          />
        </div>

        <ImagePickerField
          label="Hero Portrait Cutout"
          value={value.personal.portraitPath}
          folder="root"
          preferredSlug="portrait"
          mediaLibrary={mediaLibrary}
          stagedPreviews={stagedPreviews}
          onChange={(path) => updatePersonal("portraitPath", path)}
          onStageUpload={onStageUpload}
          onNotify={onNotify}
        />
      </section>

      {/* About Section */}
      <section className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] p-6 flex flex-col gap-5">
        <div>
          <h2 className="text-lg font-bold text-white">About Narrative &amp; Philosophy</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Controls your About headline, statement quote, story paragraphs, core values, quick facts, and interests.
          </p>
        </div>

        <div>
          <label className={labelCls}>Section Headline</label>
          <input
            type="text"
            value={value.about.headline}
            onChange={(e) => updateAbout("headline", e.target.value)}
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Featured Statement Quote</label>
          <textarea
            rows={2}
            value={value.about.statement}
            onChange={(e) => updateAbout("statement", e.target.value)}
            className={inputCls}
          />
        </div>

        {/* Paragraphs */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className={labelCls + " mb-0"}>Bio Paragraphs</span>
            <button
              type="button"
              onClick={() => updateAbout("paragraphs", [...value.about.paragraphs, ""])}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.10] font-mono text-[11px] text-accent"
            >
              <Plus className="w-3.5 h-3.5" /> Add Paragraph
            </button>
          </div>
          {value.about.paragraphs.map((para, idx) => (
            <div key={idx} className="flex gap-2 items-start">
              <textarea
                rows={3}
                value={para}
                onChange={(e) => {
                  const next = [...value.about.paragraphs];
                  next[idx] = e.target.value;
                  updateAbout("paragraphs", next);
                }}
                className={inputCls}
              />
              {value.about.paragraphs.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    updateAbout(
                      "paragraphs",
                      value.about.paragraphs.filter((_, i) => i !== idx)
                    )
                  }
                  aria-label="Remove paragraph"
                  className="p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/25"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Quick Facts */}
        <div className="flex flex-col gap-3 pt-3 border-t border-white/[0.07]">
          <div className="flex items-center justify-between">
            <span className={labelCls + " mb-0"}>Profile Metadata Quick Facts</span>
            <button
              type="button"
              onClick={() =>
                updateAbout("quickFacts", [
                  ...value.about.quickFacts,
                  { label: "", value: "" },
                ])
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.10] font-mono text-[11px] text-accent"
            >
              <Plus className="w-3.5 h-3.5" /> Add Fact
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {value.about.quickFacts.map((fact, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 p-3 rounded-xl bg-white/[0.025] border border-white/[0.07]"
              >
                <input
                  type="text"
                  placeholder="Label"
                  value={fact.label}
                  onChange={(e) => {
                    const next = [...value.about.quickFacts];
                    next[idx] = { ...next[idx], label: e.target.value };
                    updateAbout("quickFacts", next);
                  }}
                  className={inputCls + " max-w-[130px]"}
                />
                <input
                  type="text"
                  placeholder="Value"
                  value={fact.value}
                  onChange={(e) => {
                    const next = [...value.about.quickFacts];
                    next[idx] = { ...next[idx], value: e.target.value };
                    updateAbout("quickFacts", next);
                  }}
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() =>
                    updateAbout(
                      "quickFacts",
                      value.about.quickFacts.filter((_, i) => i !== idx)
                    )
                  }
                  aria-label="Delete quick fact"
                  className="p-2 rounded-lg text-rose-300 hover:bg-rose-500/15"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="flex flex-col gap-3 pt-3 border-t border-white/[0.07]">
          <div className="flex items-center justify-between">
            <span className={labelCls + " mb-0"}>Core Values</span>
            <button
              type="button"
              onClick={() =>
                updateAbout("values", [
                  ...value.about.values,
                  { title: "", description: "" },
                ])
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.10] font-mono text-[11px] text-accent"
            >
              <Plus className="w-3.5 h-3.5" /> Add Value
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {value.about.values.map((val, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.07] flex flex-col gap-2"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Title"
                    value={val.title}
                    onChange={(e) => {
                      const next = [...value.about.values];
                      next[idx] = { ...next[idx], title: e.target.value };
                      updateAbout("values", next);
                    }}
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateAbout(
                        "values",
                        value.about.values.filter((_, i) => i !== idx)
                      )
                    }
                    aria-label="Remove value"
                    className="p-2 rounded-lg text-rose-300 hover:bg-rose-500/15"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={val.description}
                  onChange={(e) => {
                    const next = [...value.about.values];
                    next[idx] = { ...next[idx], description: e.target.value };
                    updateAbout("values", next);
                  }}
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Interests Tags */}
        <div className="flex flex-col gap-3 pt-3 border-t border-white/[0.07]">
          <span className={labelCls + " mb-0"}>Passions &amp; Interests</span>
          <div className="flex flex-wrap gap-2">
            {value.about.interests.map((interest) => (
              <span
                key={interest}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.05] border border-white/[0.10] font-mono text-xs text-slate-200"
              >
                <span>{interest}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateAbout(
                      "interests",
                      value.about.interests.filter((i) => i !== interest)
                    )
                  }
                  className="text-slate-400 hover:text-rose-300"
                  aria-label={`Remove ${interest}`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2 max-w-md">
            <input
              type="text"
              placeholder="Add an interest..."
              value={newInterest}
              onChange={(e) => setNewInterest(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addInterest();
                }
              }}
              className={inputCls}
            />
            <button
              type="button"
              onClick={addInterest}
              className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] font-mono text-xs text-white"
            >
              Add
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
