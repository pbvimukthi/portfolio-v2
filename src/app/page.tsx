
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
      {/* Floating Glass Navigation */}
      <FloatingNavbar
        items={portfolioData.navigation}
        monogram={portfolioData.personal.monogram}
        hideNavbar={!!selectedProject}
      />

      {/* 00. Hero Section with Apple iPhone Lock Screen Depth Effect */}
      <AppleDepthHero data={portfolioData.personal} />

      {/* 01. About Me Section — Editorial Philosophy & Background */}
      <AboutSection
        data={portfolioData.about}
        personal={portfolioData.personal}
      />

      {/* 02. Interactive Skills & Capabilities Exhibition */}
      <SkillsSection data={portfolioData.skills} />

      {/* 03. Selected Works & Project Detail Experience */}
      <ProjectsSection
        data={portfolioData.projects}
        selectedProject={selectedProject}
        setSelectedProject={setSelectedProject}
      />

      {/* 04. Milestones, Education & Journey Chronology */}
      <JourneySection data={portfolioData.journey} />

      {/* 05. Final Cinematic Destination & Contact Hub */}
      <ContactSection
        data={portfolioData.contact}
        personal={portfolioData.personal}
      />

      {/* 06. Minimalist Premium Footer */}
      <Footer personal={portfolioData.personal} />
    </>
  );
}
