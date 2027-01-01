"use client";

import React, { useId, useState } from "react";
import { motion } from "framer-motion";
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
  ArrowUpRight,
} from "lucide-react";
import { PortfolioData } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { InteractiveButton } from "@/components/ui/InteractiveButton";
import { EASE_EDITORIAL, REVEAL_VIEWPORT } from "@/lib/motion";
import { dispatchScenePulse } from "@/lib/utils";

interface ContactSectionProps {
  data: PortfolioData["contact"];
  personal?: PortfolioData["personal"];
}

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  facebook: Facebook,
  instagram: Instagram,
  email: Mail,
  mail: Mail,
};

export const ContactSection: React.FC<ContactSectionProps> = ({ data }) => {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();

  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "drafted">("idle");

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    try {
      await navigator.clipboard.writeText(data.email);
    } catch {
      // Fallback copy for restricted clipboard permissions
      const tempInput = document.createElement("input");
      tempInput.value = data.email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    }

    setCopied(true);

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    dispatchScenePulse({ x, y, intensity: 1.25 });

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!reducedMotion) {
      const { default: confetti } = await import("canvas-confetti");
      confetti({
        particleCount: 38,
        spread: 56,
        origin: { x, y },
        colors: ["#5eead4", "#38bdf8", "#a78bfa", "#ffffff"],
      });
    }

    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nReply-To: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );

    dispatchScenePulse({ x: 0.72, y: 0.6, intensity: 1.0 });
    window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;

    setFormStatus("drafted");
    window.setTimeout(() => {
      setFormState({ name: "", email: "", message: "" });
      setFormStatus("idle");
    }, 4500);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto z-20"
    >
      {/* Editorial Section Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs uppercase tracking-ultra text-accent">
          #05 // DESTINATION &amp; CONTACT
        </span>
        <div className="h-px w-16 bg-accent/40" aria-hidden="true" />
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Headline, Direct Email & Social Hub (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
          className="lg:col-span-7 flex flex-col gap-8"
        >
          <div>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-white leading-[1.08] mb-4">
              {data.headline}
            </h2>
            <p className="text-base sm:text-lg text-slate-400 font-normal max-w-xl leading-relaxed">
              {data.subheadline}
            </p>
            {data.otherInfo && (
              <p className="text-sm text-slate-300 font-mono mt-3">
                {data.otherInfo}
              </p>
            )}
          </div>

          {/* Direct Email Copy Card */}
          <SpotlightCard tone="cyan" className="p-6 sm:p-7">
            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400 block mb-2.5">
              Direct Inbox
            </span>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <a
                href={`mailto:${data.email}`}
                data-cursor="action"
                className="text-sm sm:text-lg xl:text-xl font-semibold font-mono text-white hover:text-accent transition-colors duration-200 break-words min-w-0 rounded-md"
              >
                {data.email}
              </a>

              <InteractiveButton
                variant={copied ? "primary" : "secondary"}
                size="md"
                onClick={handleCopyEmail}
                cursorMode="copy"
                className="flex-shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="w-4 h-4 text-accent"
                      aria-hidden="true"
                    />
                    <span>Copy Email</span>
                  </>
                )}
              </InteractiveButton>
            </div>
          </SpotlightCard>

          {/* Digital Presence Links */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-slate-400 mb-3.5">
              Digital Spaces
            </h3>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.socials.map((social) => {
                const Icon =
                  SOCIAL_ICONS[social.icon.toLowerCase()] || Mail;

                return (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="external"
                      aria-label={`Visit ${social.platform} (${social.handle})`}
                      className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#0e1015]/80 hover:bg-[#131720] border border-white/[0.08] hover:border-accent-blue/45 hover:-translate-y-0.5 active:scale-[0.99] transition-[background-color,border-color,transform] duration-[240ms] ease-editorial"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] group-hover:border-accent-blue/35 flex items-center justify-center flex-shrink-0 transition-colors duration-200">
                          <Icon
                            className="w-4 h-4 text-slate-300 group-hover:text-accent transition-colors duration-200"
                            aria-hidden="true"
                          />
                        </span>
                        <div className="min-w-0">
                          <span className="block font-mono text-xs font-medium text-white">
                            {social.platform}
                          </span>
                          <span className="block text-[11px] text-slate-400 truncate">
                            {social.handle}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-slate-500 group-hover:text-accent-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[color,transform] duration-200 flex-shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>

        {/* Right Column: Accessible Message Draft Form (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.72, delay: 0.12, ease: EASE_EDITORIAL }}
          className="lg:col-span-5"
        >
          <SpotlightCard tone="blue" className="p-6 sm:p-7">
            <h3 className="text-lg font-bold text-white tracking-tight mb-1 font-mono uppercase">
              Send a Message
            </h3>
            <p className="text-xs text-slate-400 font-mono mb-6">
              Opens a pre-filled draft in your mail client addressed to my inbox.
            </p>

            <form onSubmit={handleSubmitForm} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor={nameId}
                  className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id={nameId}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.035] border border-white/[0.11] text-sm text-white placeholder-slate-500 focus:border-accent/70 focus:bg-white/[0.05] transition-colors duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor={emailId}
                  className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="name@domain.com"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.035] border border-white/[0.11] text-sm text-white placeholder-slate-500 focus:border-accent/70 focus:bg-white/[0.05] transition-colors duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor={messageId}
                  className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={4}
                  required
                  placeholder="Share your idea, opportunity, or question..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.035] border border-white/[0.11] text-sm text-white placeholder-slate-500 focus:border-accent/70 focus:bg-white/[0.05] transition-colors duration-200 resize-none"
                />
              </div>

              <InteractiveButton
                type="submit"
                variant="primary"
                size="lg"
                disabled={formStatus === "drafted"}
                className="w-full mt-1"
              >
                {formStatus === "drafted" ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Mail Draft Opened</span>
                  </>
                ) : (
                  <>
                    <Send
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span>Compose Email</span>
                  </>
                )}
              </InteractiveButton>

              <p
                aria-live="polite"
                className="text-[11px] font-mono text-slate-500 text-center pt-1"
              >
                {formStatus === "drafted"
                  ? `Draft prepared for ${data.email}.`
                  : `Direct email: ${data.email}`}
              </p>
            </form>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};
