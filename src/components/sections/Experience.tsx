"use client";

import { useRef } from "react";
import { MapPin } from "lucide-react";
import { AnimatedSection, FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Glyph, LabelIcon, Mark } from "@/components/ui/Mark";
import { PlaceholderBadge } from "@/components/ui/LanguageToggle";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { experience } from "@/lib/data/experience";
import { CircleCheck, experienceMarks } from "@/lib/marks";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

export function Experience() {
  const { t, locale } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const lineRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const line = lineRef.current;
      const list = listRef.current;
      if (!line || !list || reduced) return;

                  gsap.fromTo(
                    line,
                    { scaleY: 0 },
                    {
                      scaleY: 1,
                      ease: "none",
                      scrollTrigger: {
                        trigger: list,
                        start: "top 70%",
                        end: "bottom 75%",
                        scrub: true,
                      },
                    },
                  );
                },
                { dependencies: [reduced] },
              );

  return (
    <AnimatedSection
      id="experience"
      className="pt-20 pb-28 md:pt-36 md:pb-52 lg:pt-40 lg:pb-56 section-surface section-surface-contrast [--section-fill:var(--soft-white)] [--section-to:var(--dark-burgundy)]"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          number="02"
          label={t.experience.label}
          heading={t.experience.heading}
        />
        <div className="relative">
          <div
            ref={lineRef}
            className="absolute start-[18px] top-2 bottom-2 w-px origin-top bg-burgundy/15"
            aria-hidden="true"
          />

          <div ref={listRef} className="space-y-16 md:space-y-20">
            {experience.map((item, index) => {
              const RoleIcon = experienceMarks[item.id] ?? CircleCheck;
              return (
              <FadeIn key={item.id} delay={index * 0.06}>
                <article className="group relative ps-14 md:ps-16">
                  <span className="absolute start-0 top-0.5">
                    <Mark icon={RoleIcon} size="sm" />
                  </span>

                  <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3
                          id={index === 0 ? "experience-heading" : undefined}
                          className="font-display text-xl md:text-2xl text-charcoal leading-snug"
                        >
                          {item.role[locale]}
                        </h3>
                        {item.placeholder && <PlaceholderBadge />}
                      </div>
                      <p className="mt-2 text-burgundy font-medium">
                        {item.company[locale]}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:block sm:text-end">
                      <p className="text-base text-charcoal/70">{item.period[locale]}</p>
                      {item.location && (
                        <p className="inline-flex items-center gap-1.5 text-sm text-charcoal/55 sm:mt-0.5">
                          <MapPin className="h-3.5 w-3.5 text-burgundy/70" aria-hidden="true" />
                          {item.location[locale]}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="text-charcoal/80 leading-relaxed mb-5 text-base md:text-lg">
                    {item.description[locale]}
                  </p>

                  <ul className="space-y-3">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight.en}
                        className="flex items-start gap-3 text-base text-charcoal/80"
                      >
                        <Glyph
                          icon={CircleCheck}
                          className="mt-1 text-burgundy"
                        />
                        {highlight[locale]}
                      </li>
                    ))}
                  </ul>

                  {item.technologies && item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-6">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs tracking-wide uppercase border border-charcoal/10 text-charcoal/60 transition-colors duration-300 hover:border-burgundy/30 hover:text-burgundy"
                        >
                          <LabelIcon label={tech} className="text-burgundy/80" />
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
