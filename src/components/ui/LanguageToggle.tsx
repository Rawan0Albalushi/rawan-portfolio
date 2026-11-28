"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function LanguageToggle({
  className,
  layoutId = "language-pill",
}: {
  className?: string;
  layoutId?: string;
}) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      className={cn(
        "relative inline-flex items-center rounded-full border border-charcoal/10 p-0.5 bg-soft-white/70",
        className,
      )}
      role="group"
      aria-label={t.common.language}
    >
      {(["en", "ar"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={cn(
            "relative inline-flex items-center justify-center h-11 min-w-11 px-3 text-[0.7rem] font-medium tracking-[0.14em] leading-none rounded-full transition-all duration-200 active:scale-[0.96]",
            locale === code ? "text-soft-white" : "text-charcoal/55 hover:text-charcoal",
            code === "ar" && "font-arabic tracking-normal text-[0.9rem] leading-none",
          )}
          aria-pressed={locale === code}
        >
          {locale === code && (
            <motion.span
              layoutId={layoutId}
              className="absolute inset-0 rounded-full bg-burgundy"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              aria-hidden="true"
            />
          )}
          <span className="relative z-10">{code === "en" ? "EN" : "ع"}</span>
        </button>
      ))}
    </div>
  );
}

export function PlaceholderBadge({ className }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-xs font-medium tracking-wider uppercase rounded-sm border border-gold/40 text-gold bg-gold/5",
        className,
      )}
    >
      {t.common.placeholder}
    </span>
  );
}
