"use client";

import { cn } from "@/lib/utils/cn";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-sm border border-charcoal/10 p-1 bg-soft-white/80",
        className,
      )}
      role="group"
      aria-label="Language selection"
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={cn(
          "px-3.5 py-2 text-sm font-medium tracking-wide rounded-sm transition-all duration-200",
          locale === "en"
            ? "bg-burgundy text-soft-white"
            : "text-charcoal/60 hover:text-charcoal",
        )}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("ar")}
        className={cn(
          "px-3.5 py-2 text-sm font-medium tracking-wide rounded-sm transition-all duration-200 font-arabic",
          locale === "ar"
            ? "bg-burgundy text-soft-white"
            : "text-charcoal/60 hover:text-charcoal",
        )}
        aria-pressed={locale === "ar"}
      >
        ع
      </button>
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
