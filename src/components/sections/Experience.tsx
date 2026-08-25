"use client";

import { useRef } from "react";
import { AnimatedSection, FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderBadge } from "@/components/ui/LanguageToggle";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { experience } from "@/lib/data/experience";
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
                        scrub: 0.6,
                      },
                    },
                  );
                },
                { dependencies: [reduced] },
              );

  return (
    <AnimatedSection
      id="experience"
      className="pt-28 pb-44 md:pt-36 md:pb-52 lg:pt-40 lg:pb-56 section-surface section-surface-contrast [--section-fill:var(--soft-white)] [--section-to:var(--dark-burgundy)]"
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
            className="absolute start-[7px] md:start-[11px] top-2 bottom-2 w-px origin-top bg-burgundy/15"
            aria-hidden="true"
          />

          <div ref={listRef} className="space-y-16 md:space-y-20">
            {experience.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.06}>
                <article className="group relative ps-12 md:ps-16">
                  <span
                    data-experience-dot
                    className="absolute start-0 top-1.5 h-[15px] w-[15px] md:h-[23px] md:w-[23px] rounded-full border-2 border-burgundy bg-soft-white transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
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
                    <div className="text-end">
                      <p className="text-base text-charcoal/70">{item.period[locale]}</p>
                      {item.location && (
                        <p className="text-sm text-charcoal/55 mt-0.5">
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
                        <span className="mt-3 h-px w-3.5 bg-gold/50 shrink-0" />
                        {highlight[locale]}
                      </li>
                    ))}
                  </ul>

                  {item.technologies && item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-6">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 text-xs tracking-wide uppercase border border-charcoal/10 text-charcoal/60 transition-colors duration-300 hover:border-burgundy/30 hover:text-burgundy"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
