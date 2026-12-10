"use client";

import { useState } from "react";

import { portfolioData } from "@/data/portfolio";
import { ProjectDetail } from "@/types/portfolio";

import { FloatingNavbar } from "@/components/navigation/FloatingNavbar";
import { AppleDepthHero } from "@/components/hero/AppleDepthHero";
import { AboutSection } from "@/components/about/AboutSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { JourneySection } from "@/components/journey/JourneySection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/footer/Footer";

export default function Home() {
  const [selectedProject, setSelectedProject] =
    useState<ProjectDetail | null>(null);

  return (
    <>
      {/* Top-Level Navigation Landmark */}
      <FloatingNavbar
        items={portfolioData.navigation}
        monogram={portfolioData.personal.monogram}
        hideNavbar={!!selectedProject}
      />

      {/* Primary Document Content Landmark */}
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* 00. Hero Section with Depth Portrait & Live 3D Topology Backdrop */}
        <AppleDepthHero data={portfolioData.personal} />

        {/* 01. About Me Section */}
        <AboutSection
          data={portfolioData.about}
          personal={portfolioData.personal}
        />

        {/* 02. Skills & Areas of Interest */}
        <SkillsSection data={portfolioData.skills} />

        {/* 03. Projects & Volunteering Contributions */}
        <ProjectsSection
          data={portfolioData.projects}
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
        />

        {/* 04. Education & Journey Chronology */}
        <JourneySection data={portfolioData.journey} />

        {/* 05. Contact Hub */}
        <ContactSection
          data={portfolioData.contact}
          personal={portfolioData.personal}
        />
      </main>

      {/* Top-Level Footer Landmark */}
      <Footer personal={portfolioData.personal} />
    </>
  );
}
