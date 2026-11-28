"use client";

import { useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { Download } from "lucide-react";
import { hasPlayedIntro, useIntroReady } from "@/components/motion/PageReveal";
import { Parallax } from "@/components/motion/Parallax";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Button } from "@/components/ui/Button";
import { Mark } from "@/components/ui/Mark";
import { DURATION, EASE, gsap, originInlineStart, useGSAP } from "@/lib/gsap";
import { useLanguage, useLocalized } from "@/lib/i18n/LanguageProvider";
import { profile, focusAreas } from "@/lib/data/profile";
import { focusMarks } from "@/lib/marks";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils/cn";

export function Hero() {
  const { t, locale, dir } = useLanguage();
  const tagline = useLocalized(profile.tagline);
  const reduced = usePrefersReducedMotion();
  const introReady = useIntroReady();
  const alternateLocale = locale === "en" ? "ar" : "en";
  const [scrollHintVisible, setScrollHintVisible] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const altRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const cornerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLUListElement>(null);
  const lineVRef = useRef<HTMLDivElement>(null);
  const lineHRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const hintDotRef = useRef<HTMLSpanElement>(null);

  useLenis((lenis) => {
    const visible = lenis.scroll < 56;
    setScrollHintVisible((current) => (current === visible ? current : visible));
  });

  useGSAP(
    () => {
      const targets = [
        altRef.current,
        taglineRef.current,
        actionsRef.current,
        panelRef.current,
        cornerRef.current,
        itemsRef.current?.children,
        lineVRef.current,
        lineHRef.current,
        hintRef.current,
      ];

      if (reduced || hasPlayedIntro()) {
        gsap.set(targets, { clearProps: "all" });
        return;
      }

      if (!introReady) {
        gsap.set(targets, { autoAlpha: 0 });
        return;
      }

      const items = itemsRef.current
        ? Array.from(itemsRef.current.children)
        : [];

      const timeline = gsap.timeline({ defaults: { ease: EASE.out } });

      timeline
        .fromTo(
          altRef.current,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.7 },
          0.12,
        )
        .fromTo(
          taglineRef.current,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.7 },
          0.22,
        )
        .fromTo(
          actionsRef.current,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          0.34,
        )
        .fromTo(
          panelRef.current,
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          0.28,
        )
        .fromTo(
          cornerRef.current,
          { autoAlpha: 0, scale: 0.7 },
          { autoAlpha: 1, scale: 1, duration: 0.5, ease: EASE.expo },
          0.5,
        )
        .fromTo(
          items,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.07 },
          0.42,
        )
        .fromTo(
          lineVRef.current,
          { scaleY: 0 },
          { scaleY: 1, duration: 1, ease: EASE.expo },
          0.45,
        )
        .fromTo(
          lineHRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: EASE.expo,
            transformOrigin: originInlineStart(dir),
          },
          0.7,
        )
        .fromTo(
          hintRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.7 },
          1.05,
        );

      if (hintDotRef.current) {
        gsap.to(hintDotRef.current, {
          y: 14,
          opacity: 0.2,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [introReady, reduced, dir], scope: sectionRef },
  );

  useGSAP(
    () => {
      if (!hintRef.current) return;
      gsap.to(hintRef.current, {
        autoAlpha: scrollHintVisible ? 1 : 0,
        y: scrollHintVisible ? 0 : 18,
        duration: DURATION.fast,
        ease: EASE.out,
        overwrite: true,
      });
    },
    { dependencies: [scrollHintVisible] },
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex items-start overflow-hidden lg:items-center section-surface [--section-fill:var(--soft-white)] [--section-to:var(--beige)]"
      aria-labelledby="hero-heading"
    >
      <Parallax className="absolute inset-0 pointer-events-none" speed={48}>
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-beige/80 to-transparent lg:hidden" />
        <div className="absolute top-0 end-0 hidden h-full w-[55%] bg-beige/60 lg:block" />
        <div
          ref={lineVRef}
          className="absolute top-24 start-0 w-px h-32 origin-top bg-gold/40"
          aria-hidden="true"
        />
        <div
          ref={lineHRef}
          className="absolute bottom-32 end-[20%] h-px w-24 bg-burgundy/20"
          aria-hidden="true"
        />
      </Parallax>

      <Parallax className="relative mx-auto max-w-7xl px-6 lg:px-8 pt-[calc(6.25rem+env(safe-area-inset-top))] pb-16 md:pt-40 md:pb-24 w-full" speed={18}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <h1
              id="hero-heading"
              className={cn(
                "text-[clamp(2.6rem,6.5vw,5.25rem)] leading-[1.1] tracking-tight text-charcoal",
                locale === "ar" ? "font-arabic" : "font-display",
              )}
            >
              <SplitReveal
                text={profile.name[locale]}
                animate={introReady && !reduced && !hasPlayedIntro()}
                once={false}
              />
            </h1>
            <p
              ref={altRef}
              className={cn(
                "mt-4 text-[clamp(1.4rem,2.8vw,2.1rem)] text-burgundy/80 leading-snug",
                alternateLocale === "ar" ? "font-arabic" : "font-display",
              )}
              lang={alternateLocale}
              dir={alternateLocale === "ar" ? "rtl" : "ltr"}
            >
              {profile.name[alternateLocale]}
            </p>

            <p
              ref={taglineRef}
              className="mt-8 text-lg md:text-xl text-charcoal/80 max-w-2xl leading-relaxed"
            >
              <span className="text-burgundy font-medium">
                {profile.title[locale]}
              </span>
              <span className="mx-2 text-gold/60" aria-hidden="true">
                —
              </span>
              {tagline}
            </p>

            <div ref={actionsRef} className="mt-8 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href="#projects" variant="primary" size="lg" className="w-full sm:w-auto">
                {t.hero.viewWork}
              </Button>
              {profile.cvAvailable ? (
                <Button
                  href={profile.cv[locale]}
                  variant="outline"
                  size="lg"
                  external
                  download
                  className="w-full sm:w-auto"
                >
                  <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
                  {t.hero.downloadCv}
                </Button>
              ) : (
                <Button href="#contact" variant="outline" size="lg" className="w-full sm:w-auto">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t.hero.cvPlaceholder}
                </Button>
              )}
            </div>
          </div>

          <div ref={panelRef} className="lg:col-span-5">
            <div className="relative border border-charcoal/8 bg-soft-white/90 p-6 sm:p-8 md:p-11">
              <div
                ref={cornerRef}
                className="absolute top-0 start-0 h-8 w-8 border-t-2 border-s-2 border-burgundy"
                aria-hidden="true"
              />
              <p className="text-sm font-medium tracking-[0.18em] uppercase text-charcoal/60 mb-5 sm:mb-7">
                {locale === "en" ? "Professional Focus" : "التركيز المهني"}
              </p>
              <ul ref={itemsRef} className="space-y-3.5 sm:space-y-4">
                {focusAreas.map((area, index) => {
                  const Icon = focusMarks[index];
                  return (
                    <li key={area.en} className="flex items-center gap-3.5 group">
                      {Icon && <Mark icon={Icon} size="sm" />}
                      <span className="text-base md:text-lg text-charcoal/85 leading-snug">
                        {area[locale]}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </Parallax>

      <div
        ref={hintRef}
        className="pointer-events-none fixed inset-x-0 bottom-8 z-40 hidden justify-center md:flex md:bottom-10"
      >
        <a
          href="#about"
          aria-label={t.hero.scroll}
          className={cn(
            "pointer-events-auto flex items-center justify-center text-burgundy/70 transition-colors hover:text-burgundy",
            !scrollHintVisible && "pointer-events-none",
          )}
        >
          <span
            className="relative h-12 w-7 rounded-full border-[1.5px] border-current"
            aria-hidden="true"
          >
            <span
              ref={hintDotRef}
              className="absolute left-1/2 top-2.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-current"
            />
          </span>
        </a>
      </div>
    </section>
  );
}
