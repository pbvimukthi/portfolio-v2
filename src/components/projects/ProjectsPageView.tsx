"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Search, Sparkles, X } from "lucide-react";
import { PortfolioData, ProjectDetail } from "@/types/portfolio";
import { FloatingNavbar } from "@/components/navigation/FloatingNavbar";
import { Footer } from "@/components/footer/Footer";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { EASE_EDITORIAL, SPRING_NAV } from "@/lib/motion";
import { cn, dispatchScenePulse } from "@/lib/utils";

interface ProjectsPageViewProps {
  data: PortfolioData;
}

type ProjectFilter = "all" | "personal" | "volunteering" | "featured";

export const ProjectsPageView: React.FC<ProjectsPageViewProps> = ({ data }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(
    null
  );
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const items = data.projects.items;

  const counts = useMemo(
    () => ({
      all: items.length,
      personal: items.filter((p) => p.projectType === "personal").length,
      volunteering: items.filter((p) => p.projectType === "volunteering")
        .length,
      featured: items.filter((p) => p.featured).length,
    }),
    [items]
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return items.filter((project) => {
      if (activeFilter === "personal" && project.projectType !== "personal") {
        return false;
      }
      if (
        activeFilter === "volunteering" &&
        project.projectType !== "volunteering"
      ) {
        return false;
      }
      if (activeFilter === "featured" && !project.featured) {
        return false;
      }

      if (!query) return true;

      const haystack = [
        project.title,
        project.subtitle,
        project.category,
        project.year,
        project.description,
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [items, activeFilter, searchQuery]);

  const handleFilterChange = (
    filter: ProjectFilter,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (filter === activeFilter) return;
    setActiveFilter(filter);
    setSelectedProject(null);

    const rect = e.currentTarget.getBoundingClientRect();
    dispatchScenePulse({
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
      intensity: 0.65,
    });
  };

  const filterTabs: {
    id: ProjectFilter;
    label: string;
    count: number;
    icon?: boolean;
  }[] = [
    { id: "all", label: "All Works", count: counts.all },
    { id: "personal", label: "Personal Projects", count: counts.personal },
    { id: "volunteering", label: "Volunteering", count: counts.volunteering },
    { id: "featured", label: "Featured", count: counts.featured, icon: true },
  ];

  return (
    <>
      <FloatingNavbar
        items={data.navigation}
        monogram={data.personal.monogram}
        hideNavbar={!!selectedProject}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-20 min-h-screen pt-28 sm:pt-32 pb-20 sm:pb-28 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto w-full focus:outline-none"
      >
        {/* Back Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/"
            data-cursor="action"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-400 hover:text-accent transition-colors duration-200 rounded-lg py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Overview</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="flex items-center gap-3 mb-5">
          <span className="font-mono text-xs uppercase tracking-ultra text-accent">
            ARCHIVE // COMPLETE COLLECTION
          </span>
          <div className="h-px w-16 bg-accent/40" aria-hidden="true" />
        </div>

        <div className="mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight text-white leading-[1.06]">
            {data.projects.headline}
          </h1>
          <p className="text-slate-400 font-normal text-base sm:text-lg mt-3 max-w-2xl leading-relaxed">
            {data.projects.subheadline}
          </p>
        </div>

        {/* Filter Bar + Search Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 sm:mb-12">
          <div
            role="tablist"
            aria-label="Filter projects and contributions"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl max-w-full border border-white/[0.10] bg-[#0c0e13]/85 backdrop-blur-md self-start"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={(e) => handleFilterChange(tab.id, e)}
                  data-cursor="action"
                  className={cn(
                    "relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl font-mono text-[11px] uppercase tracking-wider whitespace-nowrap",
                    "transition-colors duration-200",
                    isActive
                      ? "text-white font-medium"
                      : "text-slate-400 hover:text-slate-100"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-page-filter-indicator"
                      className="absolute inset-0 rounded-xl bg-white/[0.09] border border-white/[0.14]"
                      transition={SPRING_NAV}
                    />
                  )}
                  {tab.icon && (
                    <Sparkles
                      className={cn(
                        "w-3 h-3 relative z-10",
                        isActive ? "text-amber-300" : "text-slate-500"
                      )}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={cn(
                      "relative z-10 text-[10px] px-1.5 py-0.5 rounded-md transition-colors duration-200",
                      isActive
                        ? "bg-accent/15 text-accent"
                        : "bg-white/[0.05] text-slate-400"
                    )}
                  >
                    {String(tab.count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Lightweight Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, stack, year..."
              aria-label="Search projects and contributions"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#0c0e13]/85 border border-white/[0.10] text-sm text-white placeholder-slate-500 focus:border-accent/65 transition-colors duration-200"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Projects Showcase List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeFilter}-${searchQuery}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
          >
            {filteredProjects.length > 0 ? (
              <>
                <h2 className="sr-only">Projects and Contributions List</h2>
                <div className="flex flex-col gap-7 sm:gap-9">
                  {filteredProjects.map((project, idx) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      index={idx}
                      onSelect={setSelectedProject}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="p-12 rounded-2xl bg-[#0e1015]/80 border border-white/[0.08] text-center">
                <p className="font-mono text-xs uppercase tracking-widest text-slate-400 mb-2">
                  No matching entries
                </p>
                <p className="text-sm text-slate-500">
                  Try clearing your search term or switching project categories.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Native Top-Layer Project Detail Modal */}
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </main>

      <Footer personal={data.personal} />
    </>
  );
};
