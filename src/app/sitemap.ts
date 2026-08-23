import type { MetadataRoute } from "next";
import { getPublishedProjects } from "@/lib/data/projects";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rawanalbalushi.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const published = getPublishedProjects();

  const projectRoutes = published.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const caseStudyRoutes = published
    .filter((p) => p.caseStudy)
    .map((project) => ({
      url: `${baseUrl}/case-studies/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
    ...caseStudyRoutes,
  ];
}
