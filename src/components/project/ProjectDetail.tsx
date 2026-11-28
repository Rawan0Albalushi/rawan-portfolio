"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/AnimatedSection";
import { Glyph, LabelIcon, Mark } from "@/components/ui/Mark";
import { PlaceholderBadge } from "@/components/ui/LanguageToggle";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { ProjectVideo } from "@/components/project/ProjectVideo";
import {
  getHostname,
  getProjectMediaFrame,
  ProjectMediaFrame,
} from "@/components/project/ProjectMedia";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { detailMarks } from "@/lib/marks";
import { cn } from "@/lib/utils/cn";
import type { Project } from "@/types";

type ProjectDetailProps = {
  project: Project;
  backHref: string;
  backLabel: string;
};

export function ProjectDetail({
  project,
  backHref,
  backLabel,
}: ProjectDetailProps) {
  const { t, locale } = useLanguage();
  const BackIcon = locale === "ar" ? ArrowRight : ArrowLeft;

  const hostname = getHostname(project.liveUrl);
  const facts = [
    project.client && { label: t.project.client, value: project.client[locale] },
    project.category && {
      label: t.project.category,
      value: project.category[locale],
    },
    { label: t.project.year, value: project.year },
    { label: t.project.role, value: project.role[locale] },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <article className="pt-[calc(6.5rem+env(safe-area-inset-top))] pb-20 md:pt-40 md:pb-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <Link
            href={backHref}
            className="inline-flex min-h-11 items-center gap-2 text-base text-charcoal/70 hover:text-burgundy transition-colors mb-8 md:mb-12 group"
          >
            <BackIcon className="h-4 w-4 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 rtl:group-hover:-translate-x-0 transition-transform" />
            {backLabel}
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-12 md:mb-16">
          <FadeIn className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3 flex-wrap">
              <span className="text-sm tracking-[0.16em] uppercase text-charcoal/50">
                {[project.category?.[locale], project.year]
                  .filter(Boolean)
                  .join("  ·  ")}
              </span>
              {project.liveUrl && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-burgundy/20 bg-burgundy/5 px-2.5 py-1 text-[11px] tracking-[0.14em] uppercase text-burgundy">
                  <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                  {t.projects.live}
                </span>
              )}
              {project.placeholder && <PlaceholderBadge />}
            </div>
            <h1
              className={cn(
                "text-4xl md:text-5xl lg:text-[3.5rem] text-charcoal leading-[1.2] tracking-tight",
                locale === "ar" ? "font-arabic" : "font-display",
              )}
            >
              {project.title[locale]}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-burgundy leading-snug max-w-2xl">
              {project.subtitle[locale]}
            </p>
          </FadeIn>

          {project.liveUrl && (
            <FadeIn delay={0.08} className="lg:col-span-4 lg:justify-self-end">
              <Magnetic className="w-full sm:w-auto">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-burgundy px-6 py-3.5 text-base font-medium text-soft-white hover:bg-dark-burgundy transition-colors active:scale-[0.985] sm:w-auto"
                >
                  {t.project.visitLive}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>
              {hostname && (
                <p className="mt-2 text-sm text-charcoal/50 tracking-wide">
                  {hostname}
                </p>
              )}
            </FadeIn>
          )}
        </div>

        {project.video && (
          <FadeIn delay={0.1}>
            <MaskReveal>
              <ProjectMediaFrame
                frame={getProjectMediaFrame(project)}
                url={project.liveUrl}
                mediaClassName="aspect-[16/10] md:aspect-[16/9]"
              >
                <ProjectVideo
                  src={project.video}
                  poster={project.poster}
                  title={project.title[locale]}
                  objectFit={project.videoFit ?? "contain"}
                />
              </ProjectMediaFrame>
            </MaskReveal>
          </FadeIn>
        )}

        <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <FadeIn delay={0.12}>
              <dl className="grid grid-cols-2 lg:grid-cols-1 gap-7 lg:sticky lg:top-32">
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
                {project.liveUrl && (
                  <div className="border-s-2 border-gold/40 ps-4">
                    <dt className="text-xs tracking-[0.16em] uppercase text-charcoal/50">
                      {t.project.liveSite}
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-burgundy hover:text-dark-burgundy"
                      >
                        {hostname || project.liveUrl}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </FadeIn>
          </div>

          <div className="lg:col-span-8 space-y-16 md:space-y-20">
            <FadeIn delay={0.14}>
              <section aria-labelledby="overview-heading">
                <h2
                  id="overview-heading"
                  className="flex items-center gap-3 text-sm font-medium tracking-[0.18em] uppercase text-burgundy mb-5"
                >
                  <span className="h-px w-6 bg-gold/50" />
                  {t.project.overview}
                </h2>
                <p className="text-lg text-charcoal/85 leading-relaxed">
                  {project.summary[locale]}
                </p>
              </section>
            </FadeIn>

            {project.scope && project.scope.length > 0 && (
              <FadeIn delay={0.16}>
                <section aria-labelledby="scope-heading">
                  <h2
                    id="scope-heading"
                    className="flex items-center gap-3 text-sm font-medium tracking-[0.18em] uppercase text-burgundy mb-6"
                  >
                    <span className="h-px w-6 bg-gold/50" />
                    {t.project.scope}
                  </h2>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {project.scope.map((item, i) => (
                      <li
                        key={item.title.en}
                        className="group rounded-xl border border-charcoal/8 bg-beige/40 p-6 transition-transform duration-300 hover:-translate-y-1"
                      >
                        <Mark size="sm" tone="beige">
                          {String(i + 1).padStart(2, "0")}
                        </Mark>
                        <h3 className="mt-2 font-medium text-charcoal">
                          {item.title[locale]}
                        </h3>
                        <p className="mt-2 text-base text-charcoal/75 leading-relaxed">
                          {item.description[locale]}
                        </p>
                      </li>
                    ))}
                  </ol>
                </section>
              </FadeIn>
            )}

            <FadeIn delay={0.18}>
              <section aria-labelledby="technologies-heading">
                <h2
                  id="technologies-heading"
                  className="flex items-center gap-3 text-sm font-medium tracking-[0.18em] uppercase text-burgundy mb-5"
                >
                  <span className="h-px w-6 bg-gold/50" />
                  {t.project.technologies}
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm tracking-wide uppercase border border-charcoal/10 text-charcoal/70 bg-beige/50"
                    >
                      <LabelIcon label={tech} className="text-burgundy/80" />
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </FadeIn>

            <DetailList
              id="challenges"
              title={t.project.challenges}
              icon={detailMarks.challenges}
              items={project.challenges.map((c) => c[locale])}
            />
            <DetailList
              id="contributions"
              title={t.project.contributions}
              icon={detailMarks.contributions}
              items={project.contributions.map((c) => c[locale])}
            />
            <DetailList
              id="outcomes"
              title={t.project.outcomes}
              icon={detailMarks.outcomes}
              items={project.outcomes.map((o) => o[locale])}
            />

            {project.liveUrl && (
              <FadeIn delay={0.22}>
                <div className="flex flex-col gap-5 rounded-2xl border border-charcoal/8 bg-beige/50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7 md:p-9">
                  <div>
                    <p className="text-sm tracking-[0.16em] uppercase text-charcoal/50 mb-2">
                      {t.project.liveSite}
                    </p>
                    <p className="text-lg text-charcoal">
                      {project.title[locale]}
                    </p>
                  </div>
                  <Magnetic className="w-full sm:w-auto">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-burgundy px-6 py-3.5 text-base font-medium text-soft-white hover:bg-dark-burgundy transition-colors active:scale-[0.985] sm:w-auto"
                    >
                      {t.project.visitLive}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Magnetic>
                </div>
              </FadeIn>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function DetailList({
  id,
  title,
  icon: Icon,
  items,
}: {
  id: string;
  title: string;
  icon: typeof detailMarks.challenges;
  items: string[];
}) {
  if (items.length === 0) return null;

  return (
    <FadeIn>
      <section aria-labelledby={`${id}-heading`}>
        <h2
          id={`${id}-heading`}
          className="flex items-center gap-3 text-sm font-medium tracking-[0.18em] uppercase text-burgundy mb-5"
        >
          <span className="h-px w-6 bg-gold/50" />
          {title}
        </h2>
        <ul className="space-y-4">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-base text-charcoal/80 leading-relaxed"
            >
              <Glyph icon={Icon} className="mt-1 text-burgundy" />
              {item}
            </li>
          ))}
        </ul>
      </section>
    </FadeIn>
  );
}
