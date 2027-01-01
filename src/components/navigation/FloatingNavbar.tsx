"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { NavItem } from "@/types/portfolio";
import { InteractiveButton } from "@/components/ui/InteractiveButton";
import { EASE_EDITORIAL, SPRING_NAV } from "@/lib/motion";
import { cn } from "@/lib/utils";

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
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Lightweight scroll-threshold detection for elevated glass surface
  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track homepage section anchors only when on "/"
  useEffect(() => {
    if (!isHomePage) return;

    const sectionIds = items
      .filter((item) => item.href.includes("#"))
      .map((item) => item.href.split("#")[1])
      .filter(Boolean);

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }

        let topSection = "";
        let maxRatio = 0;
        sectionIds.forEach((id) => {
          const r = ratios.get(id) ?? 0;
          if (r > maxRatio) {
            maxRatio = r;
            topSection = id;
          }
        });

        if (topSection) {
          setActiveSection(topSection);
        }
      },
      {
        rootMargin: "-18% 0px -48% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items, isHomePage]);

  // Close mobile menu when modal opens, route changes, or Escape is pressed
  useEffect(() => {
    if (hideNavbar) {
      setMobileMenuOpen(false);
    }
  }, [hideNavbar, pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      setMobileMenuOpen(false);

      if (isHomePage && href.includes("#")) {
        const targetId = href.split("#")[1];
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (targetEl) {
          e.preventDefault();
          const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches;
          targetEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
          window.history.replaceState(null, "", `/#${targetId}`);
        }
      }
    },
    [isHomePage]
  );

  const isNavItemActive = (href: string): boolean => {
    if (
      href === "/#projects" &&
      (pathname === "/projects" || pathname?.startsWith("/projects/"))
    ) {
      return true;
    }
    if (isHomePage && href.includes("#")) {
      const sectionId = href.split("#")[1];
      return activeSection === sectionId;
    }
    return false;
  };

  const cvPath = "/cvmine.pdf";
  const cvFileName = "Bhashitha-Vimukthi-Pathirana-CV.pdf";

  return (
    <>
      <motion.header
        initial={{ opacity: 1, y: 0 }}
        animate={{
          y: hideNavbar ? -120 : 0,
          opacity: hideNavbar ? 0 : 1,
        }}
        transition={{
          duration: 0.36,
          ease: EASE_EDITORIAL,
        }}
        style={{
          pointerEvents: hideNavbar ? "none" : undefined,
        }}
        className="fixed top-0 inset-x-0 z-40 flex justify-center p-4 sm:p-5 pointer-events-none"
      >
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className={cn(
            "pointer-events-auto flex items-center justify-between gap-2.5 lg:gap-4 max-w-[calc(100vw-1.5rem)] px-3 sm:px-4 lg:px-5 py-2 rounded-full",
            "transition-[background-color,border-color,box-shadow] duration-300 ease-editorial",
            scrolled
              ? "bg-[#0a0c10]/90 backdrop-blur-xl border border-white/[0.13] shadow-[0_14px_40px_-10px_rgba(0,0,0,0.75)]"
              : "bg-[#0a0c10]/60 backdrop-blur-md border border-white/[0.08]"
          )}
          aria-label="Primary"
        >
          {/* Monogram / Brand Anchor */}
          <Link
            href="/#hero"
            onClick={(e) => handleNavClick(e, "/#hero")}
            data-cursor="action"
            className="flex items-center gap-2.5 group text-white font-semibold tracking-tight rounded-full pr-1 transition-colors duration-200"
          >
            <span className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.14] flex items-center justify-center font-mono text-[11px] font-semibold text-white group-hover:border-accent/60 group-hover:text-accent transition-colors duration-200">
              {monogram}
            </span>
            <span className="hidden sm:inline-block md:hidden xl:inline-block font-mono text-[11px] uppercase tracking-widest text-slate-300 group-hover:text-white transition-colors duration-200 whitespace-nowrap">
              Portfolio
            </span>
          </Link>

          {/* Desktop & Tablet Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {items.map((item) => {
              const isActive = isNavItemActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  data-cursor="action"
                  aria-current={
                    isActive && isHomePage ? "location" : undefined
                  }
                  className={cn(
                    "relative px-2.5 lg:px-3.5 py-1.5 rounded-full text-[11px] font-mono tracking-wider lg:tracking-widest uppercase whitespace-nowrap",
                    "transition-colors duration-200",
                    isActive
                      ? "text-white font-medium"
                      : "text-slate-400 hover:text-slate-100"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white/[0.09] border border-white/[0.14] rounded-full"
                      transition={SPRING_NAV}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Controls: Download CV + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2">
            <InteractiveButton
              href={cvPath}
              download={cvFileName}
              variant="secondary"
              size="pill"
              cursorMode="action"
              className="hidden md:inline-flex"
              aria-label="Download CV"
            >
              <Download
                className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <span>
                <span className="hidden lg:inline">Download </span>CV
              </span>
            </InteractiveButton>

            <InteractiveButton
              variant="icon"
              size="icon"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </InteractiveButton>
          </div>
        </motion.nav>
      </motion.header>

      {/* Mobile Drawer Menu with Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && !hideNavbar && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="fixed inset-x-4 top-[4.75rem] z-40 p-5 rounded-2xl bg-[#0c0e13]/95 backdrop-blur-2xl border border-white/[0.12] shadow-2xl flex flex-col gap-4 md:hidden"
            >
              <ul className="flex flex-col gap-1.5">
                {items.map((item, idx) => {
                  const isActive = isNavItemActive(item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        aria-current={
                          isActive && isHomePage ? "location" : undefined
                        }
                        className={cn(
                          "flex items-center justify-between px-3.5 py-3 rounded-xl font-mono text-xs uppercase tracking-widest transition-colors duration-200",
                          isActive
                            ? "bg-white/[0.09] text-white font-semibold border border-white/[0.14]"
                            : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="text-[11px] text-accent">
                          #{String(idx + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <InteractiveButton
                href={cvPath}
                download={cvFileName}
                variant="primary"
                size="lg"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download CV</span>
              </InteractiveButton>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>{monogram} // PORTFOLIO</span>
                <span className="text-accent">2026</span>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
