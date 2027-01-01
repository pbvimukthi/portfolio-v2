import profileJson from "@/content/profile.json";
import projectsJson from "@/content/projects.json";
import skillsJson from "@/content/skills.json";
import experienceJson from "@/content/experience.json";
import educationJson from "@/content/education.json";
import certificationsJson from "@/content/certifications.json";
import achievementsJson from "@/content/achievements.json";
import contactJson from "@/content/contact.json";

import type {
  AchievementsContent,
  CertificationsContent,
  ContactContent,
  EducationContent,
  ExperienceContent,
  JourneyMilestone,
  PortfolioContentBundle,
  PortfolioData,
  ProfileContent,
  ProjectsContent,
  SkillsContent,
} from "@/types/portfolio";

const profile = profileJson as ProfileContent;
const projects = projectsJson as ProjectsContent;
const skills = skillsJson as SkillsContent;
const experience = experienceJson as ExperienceContent;
const education = educationJson as EducationContent;
const certifications = certificationsJson as CertificationsContent;
const achievements = achievementsJson as AchievementsContent;
const contact = contactJson as ContactContent;

export const initialContentBundle: PortfolioContentBundle = {
  profile,
  projects,
  skills,
  experience,
  education,
  certifications,
  achievements,
  contact,
};

function extractYearNumber(value?: string): number {
  if (!value) return 0;
  const matches = value.match(/\d{4}/g);
  if (!matches || matches.length === 0) return 0;
  return Number(matches[0]);
}

function formatDateRange(start?: string, end?: string, fallback?: string): string {
  if (fallback && fallback.trim()) return fallback.trim();
  const s = (start || "").trim();
  const e = (end || "").trim();
  if (s && e && s !== e) return `${s} – ${e}`;
  return s || e || "";
}

export function buildPortfolioData(bundle: PortfolioContentBundle): PortfolioData {
  const publishedProjects = [...bundle.projects.items]
    .filter((item) => item.status !== "draft")
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

  const publishedEducation = bundle.education.items.filter(
    (item) => item.status !== "draft"
  );
  const publishedExperience = bundle.experience.items.filter(
    (item) => item.status !== "draft"
  );
  const publishedAchievements = bundle.achievements.items.filter(
    (item) => item.status !== "draft"
  );
  const publishedCertifications = bundle.certifications.items.filter(
    (item) => item.status !== "draft"
  );

  // Derive chronological Journey milestones from Education, Experience & Achievements
  type TimedMilestone = JourneyMilestone & { _sortYear: number; _tieRank: number };

  const combined: TimedMilestone[] = [
    ...publishedEducation.map((edu, idx) => {
      const period = formatDateRange(edu.startDate, edu.endDate, edu.period);
      const year =
        edu.year?.trim() ||
        String(extractYearNumber(edu.endDate || edu.startDate || period) || "");
      return {
        year,
        period,
        title: edu.qualification,
        subtitle: edu.subtitle || edu.institution,
        description: edu.description,
        category: "education" as const,
        tags: edu.tags,
        _sortYear: extractYearNumber(edu.year || edu.startDate || period),
        _tieRank: idx,
      };
    }),
    ...publishedExperience.map((exp, idx) => {
      const period = formatDateRange(exp.startDate, exp.endDate);
      const year = String(extractYearNumber(exp.startDate || period) || "");
      return {
        year,
        period,
        title: exp.position,
        subtitle: exp.organization,
        description: exp.description,
        category: "experience" as const,
        tags: exp.tags,
        _sortYear: extractYearNumber(exp.startDate || period),
        _tieRank: 100 + idx,
      };
    }),
    ...publishedAchievements.map((ach, idx) => {
      const year =
        ach.year?.trim() || String(extractYearNumber(ach.date) || "");
      return {
        year,
        period: ach.date,
        title: ach.title,
        subtitle: ach.subtitle || ach.date,
        description: ach.description,
        category: "achievement" as const,
        tags: ach.tags,
        link: ach.link,
        image: ach.image,
        _sortYear: extractYearNumber(ach.year || ach.date),
        _tieRank: 200 + idx,
      };
    }),
  ];

  combined.sort((a, b) =>
    a._sortYear !== b._sortYear ? a._sortYear - b._sortYear : a._tieRank - b._tieRank
  );

  const milestones: JourneyMilestone[] = combined.map(
    ({ _sortYear: _y, _tieRank: _r, ...rest }) => rest
  );

  return {
    personal: bundle.profile.personal,
    about: bundle.profile.about,
    skills: bundle.skills,
    projects: {
      headline: bundle.projects.headline,
      subheadline: bundle.projects.subheadline,
      items: publishedProjects,
    },
    experience: {
      ...bundle.experience,
      items: publishedExperience,
    },
    education: {
      ...bundle.education,
      items: publishedEducation,
    },
    certifications: {
      ...bundle.certifications,
      items: publishedCertifications,
    },
    achievements: {
      ...bundle.achievements,
      items: publishedAchievements,
    },
    journey: {
      headline: "MY JOURNEY SO FAR",
      subheadline:
        "From my school days to university life, every milestone has been part of my journey of learning, growth, and discovery.",
      milestones,
    },
    contact: bundle.contact,
    navigation: [
      { label: "Overview", href: "/#hero" },
      { label: "About", href: "/#about" },
      { label: "Skills", href: "/#skills" },
      { label: "Projects", href: "/#projects" },
      { label: "Journey", href: "/#journey" },
      { label: "Contact", href: "/#contact" },
    ],
  };
}

export const portfolioData: PortfolioData = buildPortfolioData(initialContentBundle);
