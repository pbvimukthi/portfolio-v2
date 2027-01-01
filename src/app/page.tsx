import dynamic from "next/dynamic";
import { portfolioData } from "@/data/portfolio";

import { FloatingNavbar } from "@/components/navigation/FloatingNavbar";
import { AppleDepthHero } from "@/components/hero/AppleDepthHero";
import { AboutSection } from "@/components/about/AboutSection";
import { ProjectsPreviewSection } from "@/components/projects/ProjectsPreviewSection";
import { Footer } from "@/components/footer/Footer";

// Below-the-fold sections remain pre-rendered (ssr: true) while splitting client JS chunks
const SkillsSection = dynamic(
  () =>
    import("@/components/skills/SkillsSection").then((mod) => mod.SkillsSection),
  { ssr: true }
);

const JourneySection = dynamic(
  () =>
    import("@/components/journey/JourneySection").then(
      (mod) => mod.JourneySection
    ),
  { ssr: true }
);

const ContactSection = dynamic(
  () =>
    import("@/components/contact/ContactSection").then(
      (mod) => mod.ContactSection
    ),
  { ssr: true }
);

export default function Home() {
  return (
    <>
      {/* Top-Level Navigation Landmark */}
      <FloatingNavbar
        items={portfolioData.navigation}
        monogram={portfolioData.personal.monogram}
      />

      {/* Primary Document Content Landmark */}
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* 00. Hero Section with Depth Portrait & Deferred 3D Topology Backdrop */}
        <AppleDepthHero data={portfolioData.personal} />

        {/* 01. About Me Section */}
        <AboutSection
          data={portfolioData.about}
          personal={portfolioData.personal}
        />

        {/* 02. Skills & Areas of Interest */}
        <SkillsSection data={portfolioData.skills} />

        {/* 03. Compact Projects & Contributions Introduction -> /projects */}
        <ProjectsPreviewSection data={portfolioData.projects} />

        {/* 04. Education, Experience, Achievements & Credentials */}
        <JourneySection
          data={portfolioData.journey}
          certifications={portfolioData.certifications}
        />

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
