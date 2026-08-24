"use client";

import { Award } from "lucide-react";
import { AnimatedSection, HoverLift, Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderBadge } from "@/components/ui/LanguageToggle";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { achievements } from "@/lib/data/achievements";
import { getCaseStudies } from "@/lib/data/projects";

export function Achievements() {
  const { t, locale } = useLanguage();

  return (
    <AnimatedSection
      id="achievements"
      className="py-28 md:py-36 lg:py-40 bg-soft-white"
      aria-labelledby="achievements-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          number={getCaseStudies().length > 0 ? "06" : "05"}
          label={t.achievements.label}
          heading={t.achievements.heading}
          headingId="achievements-heading"
        />
        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {achievements.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <HoverLift>
                <article className="relative h-full p-8 md:p-9 border border-charcoal/8 hover:border-gold/30 transition-colors duration-500 group">
                  <div className="absolute top-0 start-0 w-full h-px bg-gradient-to-r from-gold/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-start" />

                  <div className="flex items-start gap-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-beige text-burgundy transition-transform duration-300 group-hover:scale-105">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <h3 className="font-display text-xl md:text-2xl text-charcoal leading-snug">
                          {item.title[locale]}
                        </h3>
                        {item.placeholder && <PlaceholderBadge />}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-charcoal/60 mb-4">
                        {item.issuer && <span>{item.issuer[locale]}</span>}
                        {item.issuer && item.year && (
                          <span aria-hidden="true">·</span>
                        )}
                        {item.year && <span>{item.year}</span>}
                      </div>
                      <p className="text-base text-charcoal/80 leading-relaxed">
                        {item.description[locale]}
                      </p>
                    </div>
                  </div>
                </article>
              </HoverLift>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </AnimatedSection>
  );
}
