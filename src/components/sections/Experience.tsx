"use client";

import { AnimatedSection, FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderBadge } from "@/components/ui/LanguageToggle";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { experience } from "@/lib/data/experience";

export function Experience() {
  const { t, locale } = useLanguage();

  return (
    <AnimatedSection
      id="experience"
      className="py-28 md:py-36 lg:py-40 bg-soft-white"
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
            className="absolute start-[7px] md:start-[11px] top-2 bottom-2 w-px bg-burgundy/15"
            aria-hidden="true"
          />

          <div className="space-y-16 md:space-y-20">
            {experience.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.08}>
                <article className="relative ps-12 md:ps-16">
                  <span
                    className="absolute start-0 top-1.5 h-[15px] w-[15px] md:h-[23px] md:w-[23px] rounded-full border-2 border-burgundy bg-soft-white"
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
                          className="px-3 py-1.5 text-xs tracking-wide uppercase border border-charcoal/10 text-charcoal/60"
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
