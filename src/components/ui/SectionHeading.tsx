"use client";

import { useRef } from "react";
import { ClipReveal } from "@/components/motion/SplitReveal";
import { DURATION, EASE, gsap, originInlineStart, useGSAP } from "@/lib/gsap";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils/cn";

type SectionHeadingProps = {
  label: string;
  heading: string;
  subheading?: string;
  align?: "start" | "center";
  className?: string;
  number?: string;
  headingId?: string;
};

export function SectionHeading({
  label,
  heading,
  subheading,
  align = "start",
  className,
  number,
  headingId,
}: SectionHeadingProps) {
  const reduced = usePrefersReducedMotion();
  const { dir } = useLanguage();
  const metaRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (reduced) return;

      if (metaRef.current) {
        gsap.fromTo(
          metaRef.current,
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION.fast + 0.15,
            ease: EASE.out,
            scrollTrigger: { trigger: metaRef.current, start: "top 90%", once: true },
          },
        );
      }

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.7,
            delay: 0.12,
            ease: EASE.expo,
            transformOrigin: originInlineStart(dir),
            scrollTrigger: { trigger: lineRef.current, start: "top 90%", once: true },
          },
        );
      }

      if (subRef.current) {
        gsap.fromTo(
          subRef.current,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            delay: 0.16,
            ease: EASE.out,
            scrollTrigger: { trigger: subRef.current, start: "top 90%", once: true },
          },
        );
      }
    },
    { dependencies: [dir, heading, reduced, subheading] },
  );

  return (
    <div
      className={cn(
        "mb-14 md:mb-20",
        align === "center" && "text-center mx-auto max-w-2xl",
        className,
      )}
    >
      <div
        ref={metaRef}
        className={cn(
          "flex items-center gap-3 mb-5",
          align === "center" && "justify-center",
        )}
      >
        {number && (
          <span className="text-gold text-sm font-medium tracking-[0.16em] uppercase">
            {number}
          </span>
        )}
        <span className="text-burgundy text-sm font-medium tracking-[0.18em] uppercase">
          {label}
        </span>
        <span
          ref={lineRef}
          className="h-px w-8 bg-gold/60"
          aria-hidden="true"
        />
      </div>
      <ClipReveal>
        <h2
          id={headingId}
          className="font-display text-3xl md:text-4xl lg:text-[2.9rem] text-charcoal leading-[1.25] tracking-tight max-w-3xl"
        >
          {heading}
        </h2>
      </ClipReveal>
      {subheading && (
        <p
          ref={subRef}
          className="mt-5 text-charcoal/80 text-base md:text-lg leading-relaxed max-w-2xl"
        >
          {subheading}
        </p>
      )}
    </div>
  );
}
