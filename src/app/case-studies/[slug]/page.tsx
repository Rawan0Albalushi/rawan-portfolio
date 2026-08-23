import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudies, getProjectBySlug } from "@/lib/data/projects";
import { ProjectDetailPage } from "@/components/project/ProjectDetailPage";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title.en} — Case Study | Rawan Albalushi`,
    description: project.summary.en,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !project.caseStudy) notFound();

  return <ProjectDetailPage project={project} variant="case-study" />;
}
