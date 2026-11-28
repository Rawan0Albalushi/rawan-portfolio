"use client";

import type { Locale } from "@/types";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { PageReveal } from "@/components/motion/PageReveal";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

export function Providers({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider initialLocale={initialLocale}>
      <SmoothScroll>
        <PageReveal />
        <ScrollProgress />
        {children}
      </SmoothScroll>
    </LanguageProvider>
  );
}
