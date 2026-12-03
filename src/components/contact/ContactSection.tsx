
"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Copy,
  Check,
  Mail,
  Github,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Send,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import confetti from "canvas-confetti";
import { PortfolioData } from "@/types/portfolio";

interface ContactSectionProps {
  data: PortfolioData["contact"];
  personal: PortfolioData["personal"];
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  data,
  personal,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "sent">("idle");

  const handleCopyEmail = (e: React.MouseEvent) => {
    navigator.clipboard.writeText(data.email);
    setCopied(true);

    // Confetti celebration burst
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 45,
      spread: 60,
      origin: { x, y },
      colors: ["#5eead4", "#38bdf8", "#a78bfa", "#ffffff"],
    });

    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.email || !formState.message) return;

    // Simulate clean submission feedback
    setFormStatus("sent");
    setTimeout(() => {
      setFormState({ name: "", email: "", message: "" });
      setFormStatus("idle");
    }, 4000);
  };

  // Social media icon mapping
  const socialIcons: Record<string, React.ElementType> = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    facebook: Facebook,
    instagram: Instagram,
    mail: Mail,
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-22 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto z-20"
    >
      {/* Editorial Section Label */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs uppercase tracking-ultra text-accent">
          #05 // DESTINATION & CONTACT
        </span>
        <div className="h-[1px] w-16 bg-accent/40" />
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Big Invitation & Direct Email Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col gap-8"
        >
          <div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] mb-4">
              {data.headline}
            </h2>
            <p className="text-base sm:text-lg text-slate-400 font-light max-w-xl leading-relaxed">
              {data.subheadline}
            </p>
          </div>

          {/* Large Copy Email Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-charcoal-800/80 border border-white/10 backdrop-blur-xl relative overflow-hidden group shadow-2xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl pointer-events-none group-hover:bg-accent/20 transition-colors" />

            <span className="font-mono text-xs uppercase tracking-widest text-slate-400 block mb-2">
              DIRECT INBOX
            </span>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <a
                href={`mailto:${data.email}`}
                className="text-lg sm:text-2xl font-bold font-mono text-white hover:text-accent transition-colors break-all"
              >
                {data.email}
              </a>

              <button
                onClick={handleCopyEmail}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-accent hover:text-black text-slate-200 text-xs font-mono uppercase tracking-wider border border-white/15 transition-all duration-300 shadow-sm flex-shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400 group-hover:text-black" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Presence Hub */}
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-slate-400 block mb-3">
              DIGITAL SPACES
            </span>

            <div className="flex flex-wrap gap-3">
              {data.socials.map((social) => {
                const Icon = socialIcons[social.icon.toLowerCase()] || Mail;

                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${social.platform}`}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/20 text-slate-300 hover:text-white transition-all duration-200 group text-xs font-mono"
                  >
                    <Icon className="w-4 h-4 text-slate-400 group-hover:text-accent transition-colors" />
                    <span>{social.platform}</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-500 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Direct Message Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="p-7 sm:p-8 rounded-3xl bg-charcoal-800/60 border border-white/[0.08] backdrop-blur-xl relative">
            <h3 className="text-xl font-bold text-white tracking-tight mb-1 font-mono">
              SEND A TRANSMISSION
            </h3>

            <p className="text-xs text-slate-400 font-mono mb-6">
              Drop a quick note directly to my terminal.
            </p>

            <form onSubmit={handleSubmitForm} className="flex flex-col gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Hunter"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell me about your concept, project, or question..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={formStatus === "sent"}
                className="w-full mt-2 py-3 rounded-xl bg-accent hover:bg-white text-black font-semibold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {formStatus === "sent" ? (
                  <>
                    <Check className="w-4 h-4 text-black" />
                    <span>Transmitted Successfully!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <span className="text-[10px] font-mono text-slate-500 text-center block pt-1">
                Tip: Direct email at {data.email} is checked daily.
              </span>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
