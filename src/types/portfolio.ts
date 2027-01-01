export type PublishStatus = "published" | "draft";

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  icon?: string;
  description?: string;
  highlight?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon?: string;
  skills: SkillItem[];
}

export interface ProjectDetail {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  featured?: boolean;
  order?: number;
  status?: PublishStatus;

  // Project classification
  projectType: "personal" | "volunteering";

  coverImage: string;
  galleryImages?: string[];
  description: string;
  challenge?: string;
  solution?: string;
  keyFeatures?: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  metrics?: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  position: string;
  organization: string;
  description: string;
  startDate: string;
  endDate: string;
  tags?: string[];
  status?: PublishStatus;
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  subtitle?: string;
  description: string;
  startDate: string;
  endDate: string;
  period?: string;
  year?: string;
  tags?: string[];
  status?: PublishStatus;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  image?: string;
  status?: PublishStatus;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  date: string;
  year?: string;
  link?: string;
  image?: string;
  tags?: string[];
  status?: PublishStatus;
}

export interface JourneyMilestone {
  year: string;
  period?: string;
  title: string;
  subtitle: string;
  description: string;
  category: "education" | "project" | "achievement" | "exploration" | "experience";
  tags?: string[];
  link?: string;
  image?: string;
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

export interface ProfileContent {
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
}

export interface SkillsContent {
  headline: string;
  subheadline: string;
  categories: SkillCategory[];
  tickerSkills: string[];
}

export interface ProjectsContent {
  headline: string;
  subheadline: string;
  items: ProjectDetail[];
}

export interface ExperienceContent {
  headline: string;
  subheadline: string;
  items: ExperienceItem[];
}

export interface EducationContent {
  headline: string;
  subheadline: string;
  items: EducationItem[];
}

export interface CertificationsContent {
  headline: string;
  subheadline: string;
  items: CertificationItem[];
}

export interface AchievementsContent {
  headline: string;
  subheadline: string;
  items: AchievementItem[];
}

export interface ContactContent {
  headline: string;
  subheadline: string;
  invitation: string;
  email: string;
  location: string;
  otherInfo?: string;
  socials: SocialLink[];
}

export interface PortfolioContentBundle {
  profile: ProfileContent;
  projects: ProjectsContent;
  skills: SkillsContent;
  experience: ExperienceContent;
  education: EducationContent;
  certifications: CertificationsContent;
  achievements: AchievementsContent;
  contact: ContactContent;
}

export interface PortfolioData {
  personal: ProfileContent["personal"];
  about: ProfileContent["about"];
  skills: SkillsContent;
  projects: ProjectsContent;
  experience: ExperienceContent;
  education: EducationContent;
  certifications: CertificationsContent;
  achievements: AchievementsContent;
  journey: {
    headline: string;
    subheadline: string;
    milestones: JourneyMilestone[];
  };
  contact: ContactContent;
  navigation: NavItem[];
}
