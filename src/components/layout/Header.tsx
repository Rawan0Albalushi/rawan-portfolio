"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X, Download } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { easeOutExpo } from "@/lib/motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { navItems } from "@/lib/i18n/translations";
import { profile } from "@/lib/data/profile";
import { getCaseStudies } from "@/lib/data/projects";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Button } from "@/components/ui/Button";

export function Header() {
  const { t, locale } = useLanguage();
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const visibleNavItems = navItems.filter(
    (item) => item.id !== "case-studies" || getCaseStudies().length > 0,
  );
  const activeSection = useActiveSection(visibleNavItems.map((item) => item.id));
  const slideFrom = locale === "ar" ? "-100%" : "100%";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-soft-white/90 backdrop-blur-md border-b border-charcoal/5 shadow-sm shadow-charcoal/5"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-[4.75rem] md:h-24 items-center justify-between gap-5">
          <Link
            href="/"
            className="group flex items-center gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy rounded-sm"
            aria-label={profile.name[locale]}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-burgundy text-soft-white font-display text-base tracking-tight transition-transform duration-300 group-hover:scale-[1.04]">
              RA
            </span>
            <span className="hidden sm:block min-w-0 max-w-[13.5rem] xl:max-w-[16rem]">
              <span className="block text-base font-medium text-charcoal leading-snug">
                {profile.name[locale]}
              </span>
              <span className="block text-xs text-charcoal/60 mt-1 tracking-wide leading-snug">
                {profile.title[locale]}
              </span>
            </span>
          </Link>

          <nav
            className="hidden xl:flex items-center gap-0.5"
            aria-label="Main navigation"
          >
            {visibleNavItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "relative px-3 py-2 text-[0.95rem] whitespace-nowrap transition-colors duration-200 rounded-sm",
                    isActive ? "text-burgundy" : "text-charcoal/80 hover:text-burgundy",
                  )}
                >
                  {t.nav[item.labelKey]}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-burgundy"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageToggle className="hidden sm:inline-flex" layoutId="language-pill-header" />
            {profile.cvAvailable ? (
              <Button
                href={profile.cv[locale]}
                variant="outline"
                size="sm"
                external
                download
                className="hidden md:inline-flex"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {t.hero.downloadCv}
              </Button>
            ) : (
              <span
                className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm text-charcoal/50 border border-charcoal/10 rounded-sm"
                title={t.hero.cvPlaceholder}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {t.hero.cvPlaceholder}
              </span>
            )}
            <button
              type="button"
              className="xl:hidden p-2 text-charcoal hover:text-burgundy transition-colors rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm xl:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: slideFrom }}
              animate={{ x: 0 }}
              exit={{ x: slideFrom }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 end-0 bottom-0 w-[min(100%,360px)] bg-soft-white border-s border-charcoal/10 shadow-2xl xl:hidden z-50"
            >
              <div className="flex items-center justify-between p-6 border-b border-charcoal/5">
                <LanguageToggle layoutId="language-pill-mobile" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-charcoal hover:text-burgundy rounded-sm"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="p-6 flex flex-col gap-1" aria-label="Mobile navigation">
                {visibleNavItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    initial={reduced ? false : { opacity: 0, x: locale === "ar" ? -12 : 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.4, ease: easeOutExpo }}
                    className={cn(
                      "px-4 py-3.5 text-base rounded-sm transition-colors",
                      activeSection === item.id
                        ? "text-burgundy bg-beige/70"
                        : "text-charcoal hover:text-burgundy hover:bg-beige/50",
                    )}
                  >
                    {t.nav[item.labelKey]}
                  </motion.a>
                ))}
                {profile.cvAvailable && (
                  <a
                    href={profile.cv[locale]}
                    download
                    onClick={() => setMobileOpen(false)}
                    className="mt-3 inline-flex items-center gap-2 px-4 py-3 text-base text-burgundy hover:bg-beige/50 rounded-sm transition-colors"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {t.hero.downloadCv}
                  </a>
                )}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
