"use client";

import React from "react";
import { ArrowUp, Heart } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";

interface FooterProps {
  personal: PortfolioData["personal"];
}

export const Footer: React.FC<FooterProps> = ({ personal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-white/[0.08] bg-charcoal-900/80 backdrop-blur-md py-10 px-6 sm:px-12 md:px-16 z-20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: Monogram & Identity */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-mono text-xs text-white">
            {personal.monogram}
          </div>
          <span className="font-mono text-xs text-slate-400">
            &copy; {currentYear} {personal.fullName}.
          </span>
        </div>

        {/* Center: Subtle philosophy */}
        <div className="text-center sm:text-left text-xs font-mono text-slate-500 hidden md:block">
           Made with <Heart className="w-3 h-3 inline-block" /> by me :)
        </div>

        {/* Right: Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-accent transition-colors p-2 rounded-xl hover:bg-white/[0.05]"
          aria-label="Back to top"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
