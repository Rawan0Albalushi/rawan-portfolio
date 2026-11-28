"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LabelIcon } from "@/components/ui/Mark";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { AnimatedSection, FadeIn, HoverLift, Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderBadge } from "@/components/ui/LanguageToggle";
import { ProjectVideo } from "@/components/project/ProjectVideo";
import {
  getHostname,
  getProjectMediaFrame,
  ProjectMediaFrame,
} from "@/components/project/ProjectMedia";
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
      className="py-20 md:py-36 lg:py-40 bg-soft-white"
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

        <div className="space-y-16 md:space-y-32">
          {showcase.map((project, index) => (
            <FeaturedProject
              key={project.slug}
              project={project}
              index={index + 1}
            />
          ))}
        </div>

        {rest.length > 0 && (
          <Stagger className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-7" delay={0.08}>
            {rest.map((project, index) => (
              <StaggerItem key={project.slug} className="h-full">
                <ProjectCard
                  project={project}
                  locale={locale}
                  index={index + showcase.length + 1}
                  cta={t.projects.viewProject}
                />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </AnimatedSection>
  );
}

function FeaturedProject({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const { t, locale } = useLanguage();
  const href = `/projects/${project.slug}`;
  const number = String(index).padStart(2, "0");
  const frame = getProjectMediaFrame(project);
  const hostname = getHostname(project.liveUrl);
  const facts = [
    project.client && { label: t.project.client, value: project.client[locale] },
    { label: t.project.role, value: project.role[locale] },
    { label: t.project.year, value: project.year },
    project.category && {
      label: t.project.category,
      value: project.category[locale],
    },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <FadeIn>
      <article>
        <div className="mb-8 flex items-center gap-4">
          <span className="font-display text-2xl leading-none text-gold">
            {number}
          </span>
          <span className="h-px flex-1 bg-charcoal/10" aria-hidden="true" />
          <span className="text-xs tracking-[0.18em] uppercase text-charcoal/45">
            {t.projects.featured}
          </span>
          {project.liveUrl && <LiveBadge label={t.projects.live} />}
        </div>

        <div className="mb-8 max-w-3xl">
          <p className="text-sm tracking-[0.16em] uppercase text-charcoal/50">
            {[project.category?.[locale], project.year]
              .filter(Boolean)
              .join("  ·  ")}
          </p>
          <h3
            className={cn(
              "mt-3 text-[clamp(2.15rem,4.4vw,3.4rem)] leading-[1.15] tracking-tight text-charcoal",
              locale === "ar" ? "font-arabic" : "font-display",
            )}
          >
            {project.title[locale]}
          </h3>
          <p className="mt-3 text-lg md:text-xl text-burgundy leading-snug">
            {project.subtitle[locale]}
          </p>
        </div>

        <Link
          href={href}
          className="group/media block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
          aria-label={`${t.projects.viewProject}: ${project.title[locale]}`}
        >
          <MaskReveal>
            <ProjectMediaFrame
              frame={frame}
              url={project.liveUrl}
              className="transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:-translate-y-1 group-hover/media:shadow-[0_36px_80px_-22px_rgba(31,31,31,0.5)]"
            >
              {project.video ? (
                <div className="media-zoom h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:scale-[1.03]">
                  <ProjectVideo
                    src={project.video}
                    poster={project.poster}
                    title={project.title[locale]}
                    objectFit={project.videoFit ?? "contain"}
                    preload="auto"
                    className="h-full"
                  />
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-soft-white/30">
                  {project.title[locale]}
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 opacity-80 transition-opacity duration-500 group-hover/media:opacity-100"
                aria-hidden="true"
              />
              <span className="pointer-events-none absolute bottom-4 start-4 inline-flex items-center gap-2 rounded-sm bg-soft-white/95 px-3.5 py-2 text-sm font-medium text-charcoal shadow-[0_10px_28px_-16px_rgba(31,31,31,0.55)] sm:bottom-5 sm:start-5 sm:opacity-0 sm:translate-y-1 sm:shadow-none sm:transition-all sm:duration-500 sm:group-hover/media:opacity-100 sm:group-hover/media:translate-y-0">
                {t.projects.preview}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </ProjectMediaFrame>
          </MaskReveal>
        </Link>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-5 lg:col-span-4 lg:grid-cols-1 lg:gap-7">
            {facts.map((fact) => (
              <div key={fact.label} className="border-s-2 border-gold/40 ps-4">
                <dt className="text-xs tracking-[0.16em] uppercase text-charcoal/50">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-charcoal/85 leading-snug">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="lg:col-span-8">
            <p className="text-base md:text-lg text-charcoal/80 leading-relaxed line-clamp-4">
              {project.summary[locale]}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs tracking-wide uppercase border border-charcoal/10 text-charcoal/65 bg-beige/50"
                >
                  <LabelIcon label={tech} className="text-burgundy/80" />
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Magnetic className="w-full sm:w-auto">
                <Link
                  href={href}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-burgundy px-5 py-3 text-base font-medium text-soft-white hover:bg-dark-burgundy transition-colors active:scale-[0.985] sm:w-auto"
                >
                  {t.projects.viewProject}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </Magnetic>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm border border-charcoal/15 px-5 py-3 text-base text-charcoal hover:border-burgundy hover:text-burgundy transition-colors active:scale-[0.985] sm:w-auto"
                >
                  {t.projects.visitLive}
                  {hostname && (
                    <span className="hidden sm:inline text-charcoal/40">
                      · {hostname}
                    </span>
                  )}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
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
  const { t } = useLanguage();
  const href =
    variant === "case-study"
      ? `/case-studies/${project.slug}`
      : `/projects/${project.slug}`;
  const number = String(index).padStart(2, "0");
  const frame = getProjectMediaFrame(project);

  return (
    <HoverLift className="group relative h-full">
      <article className="h-full">
        <Link
          href={href}
          className="flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/8 bg-beige/30 hover:bg-beige/60 hover:border-burgundy/20 transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
        >
          {project.video && (
            <MaskReveal>
              <ProjectMediaFrame
                frame={frame}
                url={project.liveUrl}
                compact
                className="rounded-none border-0 border-b border-charcoal/8 shadow-none"
              >
                <ProjectVideo
                  src={project.video}
                  poster={project.poster}
                  title={project.title[locale]}
                  objectFit={project.videoFit ?? "cover"}
                />
              </ProjectMediaFrame>
            </MaskReveal>
          )}

          <div className="flex flex-1 flex-col p-6 sm:p-8 md:p-9">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <p className="text-sm tracking-[0.16em] uppercase text-charcoal/50">
                    {number}  ·  {project.year}
                  </p>
                  {project.liveUrl && (
                    <LiveBadge label={t.projects.live} tone="light" />
                  )}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    id={headingId}
                    className={cn(
                      "text-2xl leading-snug text-charcoal group-hover:text-burgundy transition-colors",
                      locale === "ar" ? "font-arabic" : "font-display",
                    )}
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs tracking-wide uppercase border border-charcoal/10 text-charcoal/60"
                >
                  <LabelIcon label={tech} className="text-burgundy/75" />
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
      </article>
    </HoverLift>
  );
}

function LiveBadge({
  label,
  tone = "default",
}: {
  label: string;
  tone?: "default" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] tracking-[0.14em] uppercase",
        tone === "light"
          ? "border border-burgundy/20 bg-burgundy/5 text-burgundy"
          : "border border-burgundy/25 bg-burgundy/8 text-burgundy",
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-burgundy animate-pulse" />
      {label}
    </span>
  );
}
