"use client";

import { useRef } from "react";
import { useLenis } from "lenis/react";
import { gsap, originInlineStart, useGSAP } from "@/lib/gsap";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

export function ScrollProgress() {
  const reduced = usePrefersReducedMotion();
  const { dir } = useLanguage();
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (barRef.current) {
      gsap.set(barRef.current, {
        transformOrigin: originInlineStart(dir),
        scaleX: 0,
      });
    }
  }, { dependencies: [dir] });

  useLenis((lenis) => {
    if (!barRef.current) return;
    gsap.set(barRef.current, {
      scaleX: reduced ? lenis.progress : lenis.progress,
    });
  });

  return (
    <div
      ref={barRef}
      className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-[2px] bg-gold"
      aria-hidden="true"
    />
  );
}
