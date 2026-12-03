
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { NavItem } from "@/types/portfolio";

interface FloatingNavbarProps {
  items: NavItem[];
  monogram: string;
  hideNavbar?: boolean;
}

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  items,
  monogram,
  hideNavbar = false,
}) => {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scroll distance & active sections
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = items.map((item) => item.href.replace("#", ""));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);

        if (el) {
          const top = el.offsetTop;

          if (scrollPos >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  // Close mobile menu when project modal opens
  useEffect(() => {
    if (hideNavbar) {
      setMobileMenuOpen(false);
    }
  }, [hideNavbar]);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.replace("#", "");
    const targetEl = document.getElementById(targetId);

    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  // CV download settings
  const cvPath = "/cvmine.pdf";
  const cvFileName = "Bhashitha-Vimukthi-Pathirana-CV.pdf";

  return (
    <>
      {/* Floating Navbar */}
      <motion.header
        initial={{ opacity: 1, y: 0 }}
        animate={{
          y: hideNavbar ? -120 : 0,
          opacity: hideNavbar ? 0 : 1,
        }}
        transition={{
          duration: 0.45,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          pointerEvents: hideNavbar ? "none" : "auto",
        }}
        className="fixed top-0 inset-x-0 z-40 flex justify-center p-4 sm:p-5 pointer-events-none"
      >
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto flex items-center justify-between gap-4 sm:gap-6 px-4 sm:px-6 py-2.5 rounded-full transition-all duration-300 ${
            scrolled
              ? "bg-[#0c0e12]/85 backdrop-blur-xl border border-white/[0.12] shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
              : "bg-[#0c0e12]/50 backdrop-blur-md border border-white/[0.06]"
          }`}
          aria-label="Main Navigation"
        >
          {/* Monogram / Brand mark */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, "#hero")}
            className="flex items-center gap-2 group text-white font-bold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-white/20 to-white/5 border border-white/20 flex items-center justify-center font-mono text-xs text-white group-hover:border-accent group-hover:text-accent transition-colors">
              {monogram}
            </div>

            <span className="hidden sm:inline-block font-mono text-xs uppercase tracking-widest text-slate-300 group-hover:text-white transition-colors">
              Portfolio
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 sm:gap-1.5">
            {items.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? "text-white font-medium"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white/[0.08] border border-white/10 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Download CV Button */}
          <div className="flex items-center gap-2">
            <a
              href={cvPath}
              download={cvFileName}
              className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider bg-white/10 hover:bg-accent hover:text-black border border-white/15 text-slate-200 transition-all duration-300 shadow-sm group"
            >
              <Download className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Download CV</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </motion.nav>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && !hideNavbar && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 p-6 rounded-3xl bg-[#0c0e12]/95 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col gap-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {items.map((item) => {
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className={`flex items-center justify-between p-3 rounded-xl font-mono text-sm uppercase tracking-wider transition-colors ${
                      isActive
                        ? "bg-white/10 text-white font-semibold border border-white/10"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-accent">
                      #0{items.indexOf(item) + 1}
                    </span>
                  </a>
                );
              })}
            </div>

            {/* Mobile Download CV */}
            <a
              href={cvPath}
              download={cvFileName}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-accent hover:text-black border border-white/15 text-slate-200 font-mono text-xs uppercase tracking-wider transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </a>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
              <div>{monogram} PORTFOLIO</div>
              <span className="text-accent">2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
