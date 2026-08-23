"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Download } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { navItems } from "@/lib/i18n/translations";
import { profile } from "@/lib/data/profile";
import { getCaseStudies } from "@/lib/data/projects";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Button } from "@/components/ui/Button";

export function Header() {
  const { t, locale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const visibleNavItems = navItems.filter(
    (item) => item.id !== "case-studies" || getCaseStudies().length > 0,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
            <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-burgundy text-soft-white font-display text-base tracking-tight">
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
            {visibleNavItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="px-3 py-2 text-[0.95rem] whitespace-nowrap text-charcoal/80 hover:text-burgundy transition-colors duration-200 rounded-sm"
              >
                {t.nav[item.labelKey]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageToggle className="hidden sm:inline-flex" />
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
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 end-0 bottom-0 w-[min(100%,360px)] bg-soft-white border-s border-charcoal/10 shadow-2xl xl:hidden z-50"
            >
              <div className="flex items-center justify-between p-6 border-b border-charcoal/5">
                <LanguageToggle />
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
                {visibleNavItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3.5 text-base text-charcoal hover:text-burgundy hover:bg-beige/50 rounded-sm transition-colors"
                  >
                    {t.nav[item.labelKey]}
                  </a>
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
