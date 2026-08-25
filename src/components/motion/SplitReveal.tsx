"use client";

import { useMemo, useRef } from "react";
import { DURATION, EASE, gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils/cn";

type SplitRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
  animate?: boolean;
};

export function SplitReveal({
  text,
  className,
  delay = 0,
  once = true,
  animate = true,
}: SplitRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();
  const parts = useMemo(() => text.split(/(\s+)/), [text]);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || reduced || !animate) return;

      const inners = root.querySelectorAll<HTMLElement>("[data-split-inner]");
      if (inners.length === 0) return;

      if (!animate) {
        gsap.set(inners, { yPercent: reduced ? 0 : 112 });
        return;
      }

      const passed = root.getBoundingClientRect().top < window.innerHeight * 0.9;

      if (passed && once) {
        gsap.set(inners, { yPercent: 0 });
        return;
      }

      gsap.fromTo(
        inners,
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: DURATION.cinematic,
          delay,
          stagger: 0.045,
          ease: EASE.expo,
          scrollTrigger: once
            ? { trigger: root, start: "top 88%", once: true }
            : undefined,
        },
      );
    },
    { dependencies: [text, delay, once, reduced, animate] },
  );

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {parts.map((part, index) =>
          /^\s+$/.test(part) ? (
            <span key={`${part}-${index}`}>{part}</span>
          ) : (
            <span key={`${part}-${index}`} className="split-word">
              <span data-split-inner className="split-word-inner">
                {part}
              </span>
            </span>
          ),
        )}
      </span>
    </span>
  );
}

export function ClipReveal({
  children,
  className,
  delay = 0,
  yPercent = 110,
  animate = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yPercent?: number;
  animate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      if (!animate || reduced) {
        gsap.set(el, { yPercent: 0, autoAlpha: 1 });
        return;
      }

      const passed = el.getBoundingClientRect().top < window.innerHeight * 0.92;
      if (passed) {
        gsap.set(el, { yPercent: 0, autoAlpha: 1 });
        return;
      }

      gsap.fromTo(
        el,
        { yPercent, autoAlpha: 0.001 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: DURATION.cinematic,
          delay,
          ease: EASE.expo,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        },
      );
    },
    { dependencies: [delay, reduced, yPercent, animate] },
  );

  return (
    <div className={cn("overflow-hidden", className)}>
      <div ref={ref}>{children}</div>
    </div>
  );
}
