"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { easeOutExpo } from "@/lib/motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { navItems } from "@/lib/i18n/translations";
import { profile } from "@/lib/data/profile";
import { getCaseStudies } from "@/lib/data/projects";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Magnetic } from "@/components/motion/Magnetic";

export function Header() {
  const { t, locale } = useLanguage();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";
  const visibleNavItems = navItems.filter(
    (item) => item.id !== "case-studies" || getCaseStudies().length > 0,
  );
  const desktopNavItems = visibleNavItems.filter((item) => item.id !== "contact");
  const activeSection = useActiveSection(
    isHome ? visibleNavItems.map((item) => item.id) : [],
  );

  const elevated = scrolled || !isHome || mobileOpen;
  const hashHref = (href: string) => (isHome ? href : `/${href}`);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 16);
  });

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setScrolled(window.scrollY > 16);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (mobileOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [mobileOpen, lenis]);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMobileOpen(false));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50">
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 border-b border-charcoal/8 bg-soft-white/95 backdrop-blur-xl transition-opacity duration-300 sm:hidden",
            elevated ? "opacity-100" : "opacity-0",
          )}
        />
        <motion.div
          initial={reduced ? false : { y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.55, ease: easeOutExpo }}
          className="relative z-10 mx-auto max-w-7xl px-4 sm:px-5 lg:px-8 pt-[max(0.4rem,env(safe-area-inset-top))] sm:pt-3"
        >
          <div className="relative">
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                opacity: elevated ? 1 : 0,
                scale: elevated ? 1 : 0.985,
              }}
              transition={{ duration: reduced ? 0 : 0.5, ease: easeOutExpo }}
              className="absolute inset-0 hidden origin-top rounded-2xl border border-charcoal/8 bg-soft-white/96 shadow-[0_12px_40px_-18px_rgba(66,17,31,0.28)] sm:block"
            />
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ opacity: elevated ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.5, ease: easeOutExpo }}
              className="pointer-events-none absolute inset-x-8 top-0 hidden h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent sm:block"
            />

            <div className="relative flex items-center gap-2 sm:gap-3 lg:gap-5 px-0.5 sm:px-4 py-2 sm:py-2.5">
              <Link
                href="/"
                className="group flex items-center gap-2.5 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy rounded-full"
                aria-label={profile.name[locale]}
              >
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-burgundy transition-transform duration-300 group-hover:scale-[1.04]" />
                  <span
                    className="absolute inset-[1.5px] rounded-full border border-gold/35"
                    aria-hidden="true"
                  />
                  <span className="relative font-display text-[0.7rem] tracking-[0.16em] text-soft-white leading-none">
                    RA
                  </span>
                </span>
                <span
                  className={cn(
                    "hidden sm:block whitespace-nowrap text-[0.98rem] text-charcoal",
                    locale === "ar"
                      ? "font-arabic leading-normal"
                      : "font-display tracking-tight leading-none",
                  )}
                >
                  {profile.name[locale]}
                </span>
              </Link>

              <nav
                className="hidden xl:flex flex-1 items-center justify-center gap-0.5 min-w-0"
                aria-label="Main navigation"
              >
                {desktopNavItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={hashHref(item.href)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative z-0 px-3 py-2 text-[0.82rem] tracking-[0.03em] whitespace-nowrap rounded-full transition-colors duration-200",
                        locale === "ar" && "tracking-normal leading-normal",
                        isActive
                          ? "text-burgundy"
                          : "text-charcoal/70 hover:text-charcoal hover:bg-beige/60",
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-beige"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative">{t.nav[item.labelKey]}</span>
                    </a>
                  );
                })}
              </nav>

              <div className="flex items-center justify-end gap-2 shrink-0 ms-auto">
                <LanguageToggle layoutId="language-pill-header" />

                {profile.cvAvailable && (
                  <a
                    href={profile.cv[locale]}
                    download
                    className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 text-charcoal/70 transition-colors duration-200 hover:border-burgundy/40 hover:text-burgundy"
                    aria-label={t.hero.downloadCv}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                <Magnetic className="hidden xl:inline-flex" strength={0.4}>
                  <a
                    href={hashHref("#contact")}
                    className="hidden xl:inline-flex items-center h-10 px-4 rounded-full bg-burgundy text-soft-white text-[0.82rem] font-medium tracking-wide whitespace-nowrap transition-colors duration-300 hover:bg-dark-burgundy"
                  >
                    {t.nav.contact}
                  </a>
                </Magnetic>

                <button
                  ref={menuButtonRef}
                  type="button"
                  className="xl:hidden inline-flex h-11 w-11 items-center justify-center text-charcoal hover:text-burgundy transition-colors rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy"
                  onClick={() => setMobileOpen((open) => !open)}
                  aria-expanded={mobileOpen}
                  aria-controls={menuId}
                  aria-label={mobileOpen ? t.common.closeMenu : t.common.openMenu}
                >
                  {mobileOpen ? (
                    <X className="h-5 w-5 transition-transform duration-300" />
                  ) : (
                    <Menu className="h-5 w-5 transition-transform duration-300" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label={t.common.menu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: easeOutExpo }}
            className="fixed inset-0 z-40 xl:hidden bg-soft-white/92 backdrop-blur-xl"
            data-lenis-prevent
          >
            <div className="flex h-full flex-col px-6 pt-[calc(5.5rem+env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] overflow-y-auto">
              <nav
                className="flex-1 flex flex-col justify-center gap-1"
                aria-label="Mobile navigation"
              >
                {visibleNavItems.map((item, index) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={hashHref(item.href)}
                      onClick={(event) => {
                        setMobileOpen(false);
                        const href = event.currentTarget.getAttribute("href");
                        const hash = href?.slice(href.indexOf("#"));
                        if (!hash || hash === href) return;
                        event.preventDefault();
                        requestAnimationFrame(() => {
                          lenis?.start();
                          lenis?.scrollTo(hash, { offset: -96, duration: 0.8 });
                        });
                      }}
                      initial={reduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.05 * index,
                        duration: 0.45,
                        ease: easeOutExpo,
                      }}
                      className={cn(
                        "group flex min-h-14 items-center gap-4 border-b border-charcoal/8 py-3 active:text-burgundy",
                        isActive ? "text-burgundy" : "text-charcoal",
                      )}
                    >
                      <span className="w-8 shrink-0 text-[0.7rem] tracking-[0.18em] text-gold/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "text-[1.65rem] leading-normal transition-colors group-hover:text-burgundy",
                          locale === "ar" ? "font-arabic" : "font-display",
                        )}
                      >
                        {t.nav[item.labelKey]}
                      </span>
                    </motion.a>
                  );
                })}
              </nav>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-6">
                <LanguageToggle layoutId="language-pill-mobile" />
                {profile.cvAvailable && (
                  <a
                    href={profile.cv[locale]}
                    download
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-burgundy text-soft-white text-sm font-medium whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {t.hero.downloadCv}
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
