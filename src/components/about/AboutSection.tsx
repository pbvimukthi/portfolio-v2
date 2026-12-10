"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Cpu, Layers, Sparkles, MapPin } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  EASE_EDITORIAL,
  REVEAL_VIEWPORT,
  staggerContainer,
  staggerItem,
} from "@/lib/motion";

interface AboutSectionProps {
  data: PortfolioData["about"];
  personal: PortfolioData["personal"];
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  data,
  personal,
}) => {
  const valueIcons = [Sparkles, Cpu, Layers];

  return (
    <section
      id="about"
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto z-20"
    >
      {/* Editorial Section Marker */}
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-xs uppercase tracking-ultra text-accent">
          #01 // ABOUT
        </span>
        <div className="h-px w-16 bg-accent/40" aria-hidden="true" />
      </div>

      {/* Main Asymmetrical Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Statement, Narrative & Core Values (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
          className="lg:col-span-7 flex flex-col gap-7"
        >
          <h2 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-white leading-[1.08]">
            {data.headline}
          </h2>

          <blockquote className="text-lg sm:text-xl font-normal text-slate-200 leading-relaxed border-l-2 border-accent/70 pl-5 sm:pl-6 max-w-[60ch]">
            “{data.statement}”
          </blockquote>

          <div className="flex flex-col gap-4 text-slate-400 font-normal text-base leading-[1.75] max-w-[62ch]">
            {data.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Core Values Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {data.values.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <motion.div key={val.title} variants={staggerItem}>
                  <SpotlightCard
                    tone="cyan"
                    className="h-full p-5 rounded-xl bg-[#0d0f14]/80"
                  >
                    <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-3.5">
                      <Icon
                        className="w-4 h-4 text-accent"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-sm font-semibold text-white mb-1.5 font-mono tracking-tight">
                      {val.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {val.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Right Column: Profile Metadata, Passions & Current Status (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.72, delay: 0.12, ease: EASE_EDITORIAL }}
          className="lg:col-span-5 flex flex-col gap-5"
        >
          {/* Profile Metadata Card */}
          <SpotlightCard tone="blue" className="p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08]">
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate-300">
                Profile Metadata
              </h3>
              <span className="font-mono text-[10px] text-accent px-2.5 py-0.5 rounded-md bg-accent/10 border border-accent/25">
                ACTIVE
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
              {data.quickFacts.map((fact) => (
                <div key={fact.label} className="flex flex-col">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-slate-500 mb-1">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-slate-100 leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </SpotlightCard>

          {/* Interests & Exploration Cluster */}
          <SpotlightCard tone="violet" className="p-6 sm:p-7">
            <div className="flex items-center gap-2 mb-4">
              <Compass
                className="w-4 h-4 text-accent-violet"
                aria-hidden="true"
              />
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate-300">
                Passions &amp; Explorations
              </h3>
            </div>

            <ul className="flex flex-wrap gap-2" aria-label="Areas of interest">
              {data.interests.map((interest) => (
                <li
                  key={interest}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-300 hover:border-white/[0.18] hover:text-white transition-colors duration-200"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </SpotlightCard>

          {/* Grounded Identity Summary Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#0c0e13]/75 border border-white/[0.08] flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.12] flex items-center justify-center font-mono font-bold text-accent text-xs flex-shrink-0">
              {personal.monogram}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {personal.fullName}
              </p>
              <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5 flex-wrap">
                <span>{personal.role}</span>
                <span className="text-white/20" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <MapPin className="w-3 h-3 text-accent" aria-hidden="true" />
                  {personal.location}
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
