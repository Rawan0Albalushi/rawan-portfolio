"use client";

import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Download } from "lucide-react";
import { useLanguage, useLocalized } from "@/lib/i18n/LanguageProvider";
import { profile, focusAreas } from "@/lib/data/profile";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import { easeOutExpo } from "@/lib/motion";

export function Hero() {
  const { t, locale } = useLanguage();
  const tagline = useLocalized(profile.tagline);
  const reduced = useReducedMotion();
  const alternateLocale = locale === "en" ? "ar" : "en";
  const { scrollY } = useScroll();
  const decorY = useTransform(scrollY, [0, 420], [0, reduced ? 0 : 48]);
  const contentY = useTransform(scrollY, [0, 420], [0, reduced ? 0 : 18]);
  const [scrollHintVisible, setScrollHintVisible] = useState(true);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrollHintVisible(y < 56);
  });

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center section-surface overflow-hidden [--section-fill:var(--soft-white)] [--section-to:var(--beige)]"
      aria-labelledby="hero-heading"
    >
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: decorY }}
        aria-hidden="true"
      >
        <div className="absolute top-0 end-0 w-[55%] h-full bg-beige/60" />
        <motion.div
          className="absolute top-24 start-0 w-px h-32 origin-top bg-gold/40"
          initial={reduced ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.45, ease: easeOutExpo }}
        />
        <motion.div
          className="absolute bottom-32 end-[20%] h-px w-24 origin-start bg-burgundy/20"
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.7, ease: easeOutExpo }}
        />
      </motion.div>

      <motion.div
        className="relative mx-auto max-w-7xl px-6 lg:px-8 pt-32 md:pt-40 pb-24 w-full"
        style={{ y: contentY }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="overflow-hidden">
              <motion.h1
                id="hero-heading"
                className={cn(
                  "text-[clamp(2.6rem,6.5vw,5.25rem)] leading-[1.1] tracking-tight text-charcoal",
                  locale === "ar" ? "font-arabic" : "font-display",
                )}
                initial={reduced ? false : { y: "108%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: reduced ? 0 : 0.9, ease: easeOutExpo }}
              >
                {profile.name[locale]}
              </motion.h1>
            </div>
            <motion.p
              className={cn(
                "mt-4 text-[clamp(1.4rem,2.8vw,2.1rem)] text-burgundy/80 leading-snug",
                alternateLocale === "ar" ? "font-arabic" : "font-display",
              )}
              lang={alternateLocale}
              dir={alternateLocale === "ar" ? "rtl" : "ltr"}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: easeOutExpo }}
            >
              {profile.name[alternateLocale]}
            </motion.p>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: easeOutExpo }}
              className="mt-8 text-lg md:text-xl text-charcoal/80 max-w-2xl leading-relaxed"
            >
              <span className="text-burgundy font-medium">
                {profile.title[locale]}
              </span>
              <span className="mx-2 text-gold/60" aria-hidden="true">
                —
              </span>
              {tagline}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: easeOutExpo }}
              className="mt-12 flex flex-wrap items-center gap-4"
            >
              <Button href="#projects" variant="primary" size="lg">
                {t.hero.viewWork}
              </Button>
              {profile.cvAvailable ? (
                <Button
                  href={profile.cv[locale]}
                  variant="outline"
                  size="lg"
                  external
                  download
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t.hero.downloadCv}
                </Button>
              ) : (
                <Button href="#contact" variant="outline" size="lg">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t.hero.cvPlaceholder}
                </Button>
              )}
            </motion.div>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: easeOutExpo }}
            className="lg:col-span-5"
          >
            <div className="relative border border-charcoal/8 bg-soft-white/80 p-8 md:p-11">
              <motion.div
                className="absolute top-0 start-0 h-8 w-8 border-t-2 border-s-2 border-burgundy"
                aria-hidden="true"
                initial={reduced ? false : { opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5, ease: easeOutExpo }}
              />
              <p className="text-sm font-medium tracking-[0.18em] uppercase text-charcoal/60 mb-7">
                {locale === "en" ? "Professional Focus" : "التركيز المهني"}
              </p>
              <ul className="space-y-5">
                {focusAreas.map((area, i) => (
                  <motion.li
                    key={area.en}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.42 + i * 0.07, duration: 0.5, ease: easeOutExpo }}
                    className="flex items-start gap-3 group"
                  >
                    <span className="mt-3 h-px w-4 bg-gold/50 group-hover:w-6 transition-all duration-300 shrink-0" />
                    <span className="text-base md:text-lg text-charcoal/85 leading-relaxed">
                      {area[locale]}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

      </motion.div>

      <motion.div
        className="pointer-events-none fixed inset-x-0 bottom-8 z-40 flex justify-center md:bottom-10"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.7, ease: easeOutExpo }}
      >
        <motion.a
          href="#about"
          aria-label={t.hero.scroll}
          animate={{
            opacity: scrollHintVisible ? 1 : 0,
            y: scrollHintVisible ? 0 : 18,
          }}
          transition={{ duration: 0.32, ease: easeOutExpo }}
          className={cn(
            "pointer-events-auto flex items-center justify-center text-burgundy/70 transition-colors hover:text-burgundy",
            !scrollHintVisible && "pointer-events-none",
          )}
        >
          <span
            className="relative h-12 w-7 rounded-full border-[1.5px] border-current"
            aria-hidden="true"
          >
            <motion.span
              className="absolute left-1/2 top-2.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-current"
              animate={
                reduced || !scrollHintVisible
                  ? { y: 0, opacity: 1 }
                  : { y: [0, 14, 0], opacity: [1, 0.2, 1] }
              }
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
}
