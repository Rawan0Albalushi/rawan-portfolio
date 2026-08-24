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
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={cn(
        "relative inline-flex items-center rounded-sm border border-charcoal/10 p-1 bg-soft-white/80",
        className,
      )}
      role="group"
      aria-label="Language selection"
    >
      {(["en", "ar"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={cn(
            "relative px-3.5 py-2 text-sm font-medium tracking-wide rounded-sm transition-colors duration-200",
            locale === code ? "text-soft-white" : "text-charcoal/60 hover:text-charcoal",
            code === "ar" && "font-arabic",
          )}
          aria-pressed={locale === code}
        >
          {locale === code && (
            <motion.span
              layoutId={layoutId}
              className="absolute inset-0 rounded-sm bg-burgundy"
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
