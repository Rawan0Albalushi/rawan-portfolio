"use client";

import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ScrollProgress />
      {children}
    </LanguageProvider>
  );
}
