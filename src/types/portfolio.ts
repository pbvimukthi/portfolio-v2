
export interface NavItem {
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  icon?: string;
  highlight?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface ProjectDetail {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  featured?: boolean;

  // Project classification
  projectType: "personal" | "volunteering";

  coverImage: string;
  description: string;
  challenge?: string;
  solution?: string;
  keyFeatures?: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  metrics?: { label: string; value: string }[];
}

export interface JourneyMilestone {
  year: string;
  period?: string;
  title: string;
  subtitle: string;
  description: string;
  category: "education" | "project" | "achievement" | "exploration";
  tags?: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  handle: string;
  icon:
    | "github"
    | "linkedin"
    | "globe"
    | "facebook"
    | "instagram"
    | "twitter"
    | "youtube"
    | "tiktok"
    | "email";
}

export interface PortfolioData {
  personal: {
    firstName: string;
    lastName: string;
    fullName: string;
    monogram: string;
    role: string;
    status: string;
    location: string;
    email: string;
    portraitPath: string;
    portraitAlt: string;
    heroTaglineLeft: string;
    heroTaglineRight: string;
    bioShort: string;
  };

  about: {
    headline: string;
    statement: string;
    paragraphs: string[];
    values: { title: string; description: string }[];
    interests: string[];
    quickFacts: { label: string; value: string }[];
  };

  skills: {
    headline: string;
    subheadline: string;
    categories: SkillCategory[];
    tickerSkills: string[];
  };

  projects: {
    headline: string;
    subheadline: string;
    items: ProjectDetail[];
  };

  journey: {
    headline: string;
    subheadline: string;
    milestones: JourneyMilestone[];
  };

  contact: {
    headline: string;
    subheadline: string;
    invitation: string;
    email: string;
    location: string;
    socials: SocialLink[];
  };

  navigation: NavItem[];
}
