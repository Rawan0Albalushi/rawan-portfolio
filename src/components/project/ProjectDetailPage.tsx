"use client";

import { ProjectDetail } from "@/components/project/ProjectDetail";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Project } from "@/types";

export function ProjectDetailPage({
  project,
  variant,
}: {
  project: Project;
  variant: "project" | "case-study";
}) {
  const { t } = useLanguage();

  return (
    <ProjectDetail
      project={project}
      backHref={variant === "case-study" ? "/#case-studies" : "/#projects"}
      backLabel={
        variant === "case-study"
          ? t.project.backToCaseStudies
          : t.project.backToProjects
      }
    />
  );
}
