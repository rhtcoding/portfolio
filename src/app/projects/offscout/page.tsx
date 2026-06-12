import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";
import { getProject } from "@/data/projects";

const project = getProject("offscout");

export const metadata: Metadata = {
  title: project ? `${project.title} — Case Study` : "Case Study",
  description: project?.summary,
};

export default function OffScoutPage() {
  if (!project) notFound();
  return <CaseStudyLayout project={project} />;
}
