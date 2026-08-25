"use client";

import { AnimatedSection, FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp } from "@/components/ui/CountUp";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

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
      className="py-28 md:py-36 lg:py-40 bg-beige"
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
              <div className="grid grid-cols-3 gap-5 md:gap-8 pt-10 border-t border-charcoal/10">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-3xl md:text-4xl text-burgundy leading-none">
                      <CountUp value={stat.value} />
                    </p>
                    <p className="mt-2.5 text-sm text-charcoal/65 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
