"use client";

import { motion } from "motion/react";
import { ArrowDown, Download } from "lucide-react";
import { useLanguage, useLocalized } from "@/lib/i18n/LanguageProvider";
import { useHydrated } from "@/lib/hooks/useHydrated";
import { profile, focusAreas } from "@/lib/data/profile";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/AnimatedSection";
import { cn } from "@/lib/utils/cn";

export function Hero() {
  const { t, locale } = useLanguage();
  const tagline = useLocalized(profile.tagline);
  const hydrated = useHydrated();
  const alternateLocale = locale === "en" ? "ar" : "en";

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center bg-soft-white overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-0 end-0 w-[55%] h-full bg-beige/60" />
        <div className="absolute top-24 start-0 w-px h-32 bg-gold/40" />
        <div className="absolute bottom-32 end-[20%] w-24 h-px bg-burgundy/20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 pt-32 md:pt-40 pb-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <FadeIn>
              <div className="inline-flex items-center gap-2.5 mb-8">
                <span className="h-1.5 w-1.5 rounded-full bg-burgundy animate-pulse" />
                <span className="text-sm font-medium tracking-[0.16em] uppercase text-burgundy">
                  {t.hero.available}
                </span>
              </div>
            </FadeIn>

            <motion.div
              initial={hydrated ? { opacity: 0, y: 32 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                id="hero-heading"
                className={cn(
                  "text-[clamp(2.6rem,6.5vw,5.25rem)] leading-[1.1] tracking-tight text-charcoal",
                  locale === "ar" ? "font-arabic" : "font-display",
                )}
              >
                {profile.name[locale]}
              </h1>
              <p
                className={cn(
                  "mt-4 text-[clamp(1.4rem,2.8vw,2.1rem)] text-burgundy/80 leading-snug",
                  alternateLocale === "ar" ? "font-arabic" : "font-display",
                )}
                lang={alternateLocale}
                dir={alternateLocale === "ar" ? "rtl" : "ltr"}
              >
                {profile.name[alternateLocale]}
              </p>
            </motion.div>

            <motion.p
              initial={hydrated ? { opacity: 0, y: 20 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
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
              initial={hydrated ? { opacity: 0, y: 16 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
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
            initial={hydrated ? { opacity: 0, x: 24 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative border border-charcoal/8 bg-soft-white/80 p-8 md:p-11">
              <div className="absolute top-0 start-0 w-8 h-8 border-t-2 border-s-2 border-burgundy" aria-hidden="true" />
              <p className="text-sm font-medium tracking-[0.18em] uppercase text-charcoal/60 mb-7">
                {locale === "en" ? "Professional Focus" : "التركيز المهني"}
              </p>
              <ul className="space-y-5">
                {focusAreas.map((area, i) => (
                  <motion.li
                    key={area.en}
                    initial={hydrated ? { opacity: 0, x: 12 } : false}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.06 }}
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

        <motion.a
          href="#about"
          initial={hydrated ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-6 md:bottom-8 start-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal/40 hover:text-burgundy transition-colors"
          aria-label={t.hero.scroll}
        >
          <span className="text-xs tracking-[0.2em] uppercase">{t.hero.scroll}</span>
          <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
