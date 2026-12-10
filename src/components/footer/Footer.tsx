"use client";

import React from "react";
import { ArrowUp, Heart } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";
import { InteractiveButton } from "@/components/ui/InteractiveButton";

interface FooterProps {
  personal: PortfolioData["personal"];
}

export const Footer: React.FC<FooterProps> = ({ personal }) => {
  const scrollToTop = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-white/[0.08] bg-[#06070a]/90 backdrop-blur-md py-9 px-6 sm:px-10 md:px-16 z-20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Monogram & Copyright */}
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.14] flex items-center justify-center font-mono text-[11px] font-semibold text-white">
            {personal.monogram}
          </span>
          <span className="font-mono text-xs text-slate-400">
            &copy; {currentYear} {personal.fullName}.
          </span>
        </div>

        {/* Center Sign-off */}
        <p className="text-center text-xs font-mono text-slate-500 hidden md:flex items-center gap-1.5">
          <span>Made with</span>
          <Heart
            className="w-3.5 h-3.5 text-accent inline-block"
            aria-label="love"
          />
          <span>by me :)</span>
        </p>

        {/* Back to Top */}
        <InteractiveButton
          variant="ghost"
          size="sm"
          onClick={scrollToTop}
          cursorMode="scroll"
          aria-label="Back to top"
        >
          <span>Back to Top</span>
          <ArrowUp
            className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </InteractiveButton>
      </div>
    </footer>
  );
};
