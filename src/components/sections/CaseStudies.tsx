"use client";

import { AnimatedSection, Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/sections/Projects";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getCaseStudies } from "@/lib/data/projects";

export function CaseStudies() {
  const { t, locale } = useLanguage();
  const caseStudies = getCaseStudies();

  if (caseStudies.length === 0) return null;

  return (
    <AnimatedSection
      id="case-studies"
      className="py-20 md:py-36 lg:py-40 bg-beige"
      aria-labelledby="case-studies-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          number="05"
          label={t.caseStudies.label}
          heading={t.caseStudies.heading}
          subheading={t.caseStudies.subheading}
          headingId="case-studies-heading"
        />

        <Stagger className="grid grid-cols-1 gap-8 md:gap-10">
          {caseStudies.map((study, index) => (
            <StaggerItem key={study.slug}>
              <ProjectCard
                project={study}
                locale={locale}
                index={index + 1}
                cta={t.caseStudies.readCaseStudy}
                variant="case-study"
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </AnimatedSection>
  );
}
