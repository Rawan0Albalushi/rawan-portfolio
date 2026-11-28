"use client";

import { AnimatedSection, FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp } from "@/components/ui/CountUp";
import { Mark } from "@/components/ui/Mark";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { aboutMarks } from "@/lib/marks";

export function About() {
  const { t } = useLanguage();

  const stats = [
    { label: t.about.stat1Label, value: t.about.stat1Value },
    { label: t.about.stat2Label, value: t.about.stat2Value },
    { label: t.about.stat3Label, value: t.about.stat3Value },
  ];

  return (
    <AnimatedSection
      id="about"
      className="py-20 md:py-36 lg:py-40 bg-beige"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              number="01"
              label={t.about.label}
              heading={t.about.heading}
            />
          </div>

          <div className="lg:col-span-7 space-y-10">
            <FadeIn intensity="cinematic">
              <p
                id="about-heading"
                className="text-lg md:text-xl text-charcoal/85 leading-relaxed"
              >
                {t.about.p1}
              </p>
            </FadeIn>
            <FadeIn delay={0.08}>
              <p className="text-base md:text-lg text-charcoal/80 leading-relaxed">
                {t.about.p2}
              </p>
            </FadeIn>

            <FadeIn delay={0.16}>
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-charcoal/10 pt-8 md:grid-cols-3 md:gap-8 md:pt-10">
                {stats.map((stat, index) => {
                  const Icon = aboutMarks[index];
                  const phrase = index === 2;
                  return (
                    <div
                      key={stat.label}
                      className={phrase ? "col-span-2 md:col-span-1" : undefined}
                    >
                      {Icon && <Mark icon={Icon} size="sm" tone="beige" />}
                      <p
                        className={
                          phrase
                            ? "mt-4 font-display text-[1.65rem] leading-snug text-burgundy md:text-4xl md:leading-none"
                            : "mt-4 font-display text-4xl leading-none text-burgundy md:text-4xl"
                        }
                      >
                        <CountUp value={stat.value} />
                      </p>
                      <p className="mt-2.5 text-sm text-charcoal/65 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
