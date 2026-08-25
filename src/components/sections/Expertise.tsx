"use client";

import { Shield, Code2, Layers, Wrench } from "lucide-react";
import { HorizontalScroll } from "@/components/motion/HorizontalScroll";
import { AnimatedSection, HoverLift } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { skillCategories } from "@/lib/data/skills";

const icons = [Shield, Code2, Layers, Wrench];

export function Expertise() {
  const { t, locale } = useLanguage();

  return (
    <AnimatedSection
      id="expertise"
      className="bg-dark-burgundy text-soft-white"
      aria-labelledby="expertise-heading"
    >
      <HorizontalScroll
        className="py-28 md:py-36 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-32"
        header={
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              number="03"
              label={t.expertise.label}
              heading={t.expertise.heading}
              subheading={t.expertise.subheading}
              className="[&_h2]:text-soft-white [&_p]:text-soft-white/75 [&_span]:text-gold"
            />
          </div>
        }
      >
        {skillCategories.map((category, index) => {
          const Icon = icons[index % icons.length];
          return (
            <div
              key={category.id}
              className="horizontal-item h-full"
            >
              <HoverLift>
                <article className="group relative h-full p-8 md:p-10 border border-soft-white/10 hover:border-gold/30 transition-colors duration-500 lg:min-h-[28rem]">
                  <div
                    className="absolute inset-x-0 top-0 h-px origin-start scale-x-0 bg-gradient-to-r from-gold/70 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start gap-4 mb-8">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-soft-white/5 text-gold transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3
                      id={index === 0 ? "expertise-heading" : undefined}
                      className="font-display text-2xl text-soft-white pt-2 leading-snug"
                    >
                      {category.title[locale]}
                    </h3>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3.5">
                    {category.items.map((item) => (
                      <li
                        key={item.en}
                        className="flex items-start gap-2.5 text-base text-soft-white/80 leading-snug"
                      >
                        <span className="mt-2.5 h-px w-3 bg-gold/40 shrink-0" />
                        {item[locale]}
                      </li>
                    ))}
                  </ul>
                </article>
              </HoverLift>
            </div>
          );
        })}
      </HorizontalScroll>
    </AnimatedSection>
  );
}
