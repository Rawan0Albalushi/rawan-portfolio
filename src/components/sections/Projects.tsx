"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { AnimatedSection, FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderBadge } from "@/components/ui/LanguageToggle";
import { ProjectVideo } from "@/components/project/ProjectVideo";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getFeaturedProjects } from "@/lib/data/projects";
import { cn } from "@/lib/utils/cn";
import type { Project } from "@/types";

export function Projects() {
  const { t, locale } = useLanguage();
  const featuredProjects = getFeaturedProjects();
  const showcase = featuredProjects.slice(0, 2);
  const rest = featuredProjects.slice(2);

  return (
    <AnimatedSection
      id="projects"
      className="py-28 md:py-36 lg:py-40 bg-soft-white"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          number="04"
          label={t.projects.label}
          heading={t.projects.heading}
          subheading={t.projects.subheading}
          headingId="projects-heading"
        />

        <div className="space-y-10">
          {showcase.map((project, index) => (
            <FeaturedProject
              key={project.slug}
              project={project}
              locale={locale}
              index={index + 1}
              viewLabel={t.projects.viewProject}
              visitLabel={t.projects.visitLive}
              liveLabel={t.projects.live}
              featuredLabel={t.projects.featured}
            />
          ))}
        </div>

        {rest.length > 0 && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-7">
            {rest.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                locale={locale}
                index={index + showcase.length + 1}
                cta={t.projects.viewProject}
              />
            ))}
          </div>
        )}
      </div>
    </AnimatedSection>
  );
}

type FeaturedProjectProps = {
  project: Project;
  locale: "en" | "ar";
  index: number;
  viewLabel: string;
  visitLabel: string;
  liveLabel: string;
  featuredLabel: string;
};

function FeaturedProject({
  project,
  locale,
  index,
  viewLabel,
  visitLabel,
  liveLabel,
  featuredLabel,
}: FeaturedProjectProps) {
  const href = `/projects/${project.slug}`;
  const number = String(index).padStart(2, "0");
  const reverse = index % 2 === 0;
  const videoFit = project.videoFit ?? "contain";

  return (
    <FadeIn>
      <article className="group relative overflow-hidden rounded-[1.75rem] border border-charcoal/10 bg-charcoal text-soft-white shadow-[0_24px_80px_-32px_rgba(43,43,43,0.55)]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(176,141,87,0.18),transparent_42%),radial-gradient(ellipse_at_bottom_right,rgba(107,31,50,0.45),transparent_50%)]"
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[36rem] lg:min-h-[40rem]">
          <div
            className={cn(
              "lg:col-span-5 flex flex-col justify-between p-8 md:p-11 lg:p-14 order-2",
              reverse ? "lg:order-2" : "lg:order-1",
            )}
          >
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <span className="font-display text-gold/90 text-lg tracking-wide">
                  {number}
                </span>
                <span className="h-px w-8 bg-gold/40" aria-hidden="true" />
                <span className="text-xs tracking-[0.16em] uppercase text-soft-white/60">
                  {featuredLabel}
                </span>
                {project.liveUrl && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-[11px] tracking-[0.14em] uppercase text-gold">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                    {liveLabel}
                  </span>
                )}
              </div>

              <p className="text-sm tracking-[0.16em] uppercase text-soft-white/55 mb-3">
                {[project.category?.[locale], project.year]
                  .filter(Boolean)
                  .join("  ·  ")}
              </p>

              <h3
                className={cn(
                  "text-[clamp(2.1rem,4vw,3.25rem)] leading-[1.15] tracking-tight text-soft-white",
                  locale === "ar" ? "font-arabic" : "font-display",
                )}
              >
                {project.title[locale]}
              </h3>
              <p className="mt-4 text-lg md:text-xl text-gold/90 leading-snug">
                {project.subtitle[locale]}
              </p>
              <p className="mt-6 text-base md:text-lg text-soft-white/80 leading-relaxed max-w-lg">
                {project.summary[locale]}
              </p>
            </div>

            <div className="mt-12">
              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs tracking-wide uppercase border border-soft-white/12 text-soft-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 rounded-sm bg-soft-white px-5 py-3 text-base font-medium text-charcoal hover:bg-beige transition-colors"
                >
                  {viewLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-soft-white/20 px-5 py-3 text-base text-soft-white/90 hover:border-gold hover:text-gold transition-colors"
                  >
                    {visitLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>

          <div
            className={cn(
              "lg:col-span-7 relative min-h-[20rem] sm:min-h-[26rem] lg:min-h-full order-1",
              reverse ? "lg:order-1" : "lg:order-2",
            )}
          >
            <Link
              href={href}
              className="absolute inset-3 sm:inset-5 lg:inset-6 overflow-hidden rounded-[1.15rem] project-stage ring-1 ring-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              aria-label={`${viewLabel}: ${project.title[locale]}`}
            >
              {project.video ? (
                <motion.div
                  className="h-full w-full"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectVideo
                    src={project.video}
                    poster={project.poster}
                    title={project.title[locale]}
                    objectFit={videoFit}
                    preload="auto"
                    className="h-full"
                  />
                </motion.div>
              ) : (
                <div className="flex h-full items-center justify-center text-soft-white/30">
                  {project.title[locale]}
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10"
                aria-hidden="true"
              />
              <span className="pointer-events-none absolute top-4 start-4 h-6 w-6 border-t border-s border-gold/50" aria-hidden="true" />
              <span className="pointer-events-none absolute top-4 end-4 h-6 w-6 border-t border-e border-gold/50" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-4 start-4 h-6 w-6 border-b border-s border-gold/50" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-4 end-4 h-6 w-6 border-b border-e border-gold/50" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </FadeIn>
  );
}

type ProjectCardProps = {
  project: Project;
  locale: "en" | "ar";
  index: number;
  cta: string;
  headingId?: string;
  variant?: "default" | "case-study";
};

export function ProjectCard({
  project,
  locale,
  index,
  cta,
  headingId,
  variant = "default",
}: ProjectCardProps) {
  const href =
    variant === "case-study"
      ? `/case-studies/${project.slug}`
      : `/projects/${project.slug}`;
  const number = String(index).padStart(2, "0");

  return (
    <FadeIn delay={index * 0.08}>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        className="group relative h-full"
      >
        <Link
          href={href}
          className="flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/8 bg-beige/30 hover:bg-beige/60 hover:border-burgundy/20 transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
        >
          {project.video && (
            <div className="relative aspect-[16/10] overflow-hidden project-stage">
              <ProjectVideo
                src={project.video}
                poster={project.poster}
                title={project.title[locale]}
                objectFit={project.videoFit ?? "cover"}
              />
            </div>
          )}

          <div className="flex flex-1 flex-col p-8 md:p-9">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-sm tracking-[0.16em] uppercase text-charcoal/50 mb-2">
                  {number}  ·  {project.year}
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    id={headingId}
                    className="font-display text-2xl leading-snug text-charcoal group-hover:text-burgundy transition-colors"
                  >
                    {project.title[locale]}
                  </h3>
                  {project.placeholder && <PlaceholderBadge />}
                </div>
                <p className="mt-2 text-base text-burgundy/85 leading-snug">
                  {project.subtitle[locale]}
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-charcoal/10 group-hover:border-burgundy group-hover:bg-burgundy group-hover:text-soft-white transition-all duration-300">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <p className="text-charcoal/80 leading-relaxed flex-1 mb-7 line-clamp-3">
              {project.summary[locale]}
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs tracking-wide uppercase border border-charcoal/10 text-charcoal/60"
                >
                  {tech}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-2 text-base font-medium text-burgundy">
              {cta}
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </div>
        </Link>
      </motion.article>
    </FadeIn>
  );
}
