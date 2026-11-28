"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { Glyph } from "@/components/ui/Mark";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { profile } from "@/lib/data/profile";
import { socialLinks } from "@/lib/data/social";
import { socialMarks } from "@/lib/marks";

export function Footer() {
  const { t, locale } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-burgundy text-soft-white/80">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-[max(4rem,env(safe-area-inset-bottom))] md:pt-24 md:pb-[max(6rem,env(safe-area-inset-bottom))] lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-10">
          <FadeIn className="md:col-span-5">
            <Link href="/" className="inline-block group">
              <span
                className={
                  locale === "ar"
                    ? "font-arabic text-[1.7rem] text-soft-white tracking-tight leading-snug"
                    : "font-display text-[1.7rem] text-soft-white tracking-tight leading-snug"
                }
              >
                {profile.name[locale]}
              </span>
            </Link>
            <p className="mt-4 text-base text-soft-white/75 max-w-sm leading-relaxed">
              {profile.title[locale]}
            </p>
            <p
              className={
                locale === "en"
                  ? "mt-1 text-base font-arabic text-soft-white/65"
                  : "mt-1 text-base font-display text-soft-white/65"
              }
            >
              {profile.name[locale === "en" ? "ar" : "en"]}
            </p>
          </FadeIn>

          <FadeIn delay={0.08} className="md:col-span-3">
            <h3 className="text-sm font-medium tracking-[0.16em] uppercase text-gold mb-5">
              {t.contact.socialLabel}
            </h3>
            <Stagger className="space-y-3.5" delay={0.1}>
              {socialLinks.map((link) => {
                const Icon = socialMarks[link.id];
                return (
                <StaggerItem key={link.id}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center gap-2.5 text-base text-soft-white/80 hover:text-soft-white transition-colors group link-draw"
                    {...(link.placeholder
                      ? { "aria-disabled": true, onClick: (e) => e.preventDefault() }
                      : {})}
                  >
                    {Icon && <Glyph icon={Icon} className="text-gold" />}
                    {link.label[locale]}
                    {link.placeholder && (
                      <span className="text-[10px] text-gold/70 uppercase tracking-wider">
                        ({t.common.placeholder})
                      </span>
                    )}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all"
                      aria-hidden="true"
                    />
                  </a>
                </StaggerItem>
                );
              })}
            </Stagger>
          </FadeIn>

          <FadeIn delay={0.12} className="md:col-span-4 md:text-end">
            <p className="text-base text-soft-white/60">
              © {year} {profile.name[locale]}. {t.footer.rights}
            </p>
            <p className="mt-2 text-sm text-soft-white/40 tracking-wide">
              {t.footer.builtWith}
            </p>
          </FadeIn>
        </div>

        <div className="mt-12 pt-8 border-t border-soft-white/10 flex items-center justify-between">
          <span className="h-px flex-1 max-w-[120px] bg-gold/30" aria-hidden="true" />
          <span className="mx-6 text-gold/40 text-xs tracking-[0.3em] uppercase">
            RA
          </span>
          <span className="h-px flex-1 max-w-[120px] bg-gold/30" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}
