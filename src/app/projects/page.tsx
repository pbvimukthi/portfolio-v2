import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { ProjectsPageView } from "@/components/projects/ProjectsPageView";

export const metadata: Metadata = {
  title: `Projects & Contributions — ${portfolioData.personal.fullName}`,
  description: `Complete archive of personal software projects and volunteering contributions by ${portfolioData.personal.fullName}.`,
};

export default function ProjectsPage() {
  return <ProjectsPageView data={portfolioData} />;
}
