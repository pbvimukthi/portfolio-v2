"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import type { ContactContent, SocialLink } from "@/types/portfolio";

interface ContactEditorProps {
  value: ContactContent;
  onChange: (next: ContactContent) => void;
}

const inputCls =
  "w-full px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.11] text-sm text-white placeholder-slate-500 focus:border-accent transition-colors";
const labelCls =
  "block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5";

const SOCIAL_ICON_OPTIONS: SocialLink["icon"][] = [
  "github",
  "linkedin",
  "facebook",
  "instagram",
  "twitter",
  "youtube",
  "tiktok",
  "globe",
  "email",
];

export const ContactEditor: React.FC<ContactEditorProps> = ({
  value,
  onChange,
}) => {
  const updateSocial = (idx: number, patch: Partial<SocialLink>) => {
    const next = [...value.socials];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...value, socials: next });
  };

  const addSocial = () => {
    onChange({
      ...value,
      socials: [
        ...value.socials,
        { platform: "Website", url: "https://", handle: "", icon: "globe" },
      ],
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] p-6 flex flex-col gap-4">
        <h2 className="text-lg font-bold text-white">Contact Details</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <label className={labelCls}>Email Address</label>
            <input
              type="email"
              value={value.email}
              onChange={(e) => onChange({ ...value, email: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Location</label>
            <input
              type="text"
              value={value.location}
              onChange={(e) => onChange({ ...value, location: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Other Contact Info (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Timezone (GMT+5:30) or availability note"
              value={value.otherInfo || ""}
              onChange={(e) =>
                onChange({ ...value, otherInfo: e.target.value })
              }
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Subheadline</label>
          <textarea
            rows={2}
            value={value.subheadline}
            onChange={(e) =>
              onChange({ ...value, subheadline: e.target.value })
            }
            className={inputCls}
          />
        </div>
      </section>

      <section className="rounded-2xl bg-[#0d0f15] border border-white/[0.09] p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Social Media Links</h2>
            <p className="text-xs text-slate-400">
              Displayed in your Contact section Digital Spaces hub.
            </p>
          </div>
          <button
            type="button"
            onClick={addSocial}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent hover:bg-[#7af2df] text-[#08090b] font-mono text-xs font-semibold uppercase tracking-wider"
          >
            <Plus className="w-4 h-4" /> Add Social Link
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {value.socials.map((social, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.07] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
            >
              <div className="lg:col-span-2">
                <label className={labelCls}>Platform</label>
                <input
                  type="text"
                  value={social.platform}
                  onChange={(e) =>
                    updateSocial(idx, { platform: e.target.value })
                  }
                  className={inputCls}
                />
              </div>
              <div className="lg:col-span-2">
                <label className={labelCls}>Icon</label>
                <select
                  value={social.icon}
                  onChange={(e) =>
                    updateSocial(idx, {
                      icon: e.target.value as SocialLink["icon"],
                    })
                  }
                  className={inputCls}
                >
                  {SOCIAL_ICON_OPTIONS.map((icon) => (
                    <option key={icon} value={icon} className="bg-[#0d0f15]">
                      {icon}
                    </option>
                  ))}
                </select>
              </div>
              <div className="lg:col-span-3">
                <label className={labelCls}>Handle / Display</label>
                <input
                  type="text"
                  value={social.handle}
                  onChange={(e) => updateSocial(idx, { handle: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="lg:col-span-4">
                <label className={labelCls}>Profile URL</label>
                <input
                  type="url"
                  value={social.url}
                  onChange={(e) => updateSocial(idx, { url: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="lg:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...value,
                      socials: value.socials.filter((_, i) => i !== idx),
                    })
                  }
                  aria-label={`Remove ${social.platform}`}
                  className="p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/25"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
