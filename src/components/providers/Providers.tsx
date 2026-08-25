"use client";

import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { PageReveal } from "@/components/motion/PageReveal";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <SmoothScroll>
        <PageReveal />
        <ScrollProgress />
        {children}
      </SmoothScroll>
    </LanguageProvider>
  );
}
