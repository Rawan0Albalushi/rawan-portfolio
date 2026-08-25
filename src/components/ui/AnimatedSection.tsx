"use client";

import { useRef } from "react";
import { DURATION, EASE, gsap, isFinePointer, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils/cn";

type AnimatedSectionProps = React.ComponentPropsWithoutRef<"section">;

export function AnimatedSection({
  children,
  className,
  ...props
}: AnimatedSectionProps) {
  return (
    <section className={cn(className)} {...props}>
      {children}
    </section>
  );
}

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  intensity?: "subtle" | "cinematic";
};

export function FadeIn({
  children,
  className,
  delay = 0,
  y = 28,
  intensity = "subtle",
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const distance = intensity === "cinematic" ? y : Math.min(y, 22);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;

      gsap.fromTo(
        el,
        { autoAlpha: 0, y: distance },
        {
          autoAlpha: 1,
          y: 0,
          duration: intensity === "cinematic" ? DURATION.cinematic : DURATION.base,
          delay,
          ease: EASE.out,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        },
      );
    },
    { dependencies: [delay, distance, intensity, reduced] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function Stagger({ children, className, delay = 0.04 }: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;
      const items = el.querySelectorAll<HTMLElement>("[data-stagger-item]");
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          delay,
          ease: EASE.out,
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        },
      );
    },
    { dependencies: [delay, reduced] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-stagger-item className={className}>
      {children}
    </div>
  );
}

export function HoverLift({
  children,
  className,
  y = -6,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced || !isFinePointer()) return;

      const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: EASE.out });
      const onEnter = () => yTo(y);
      const onLeave = () => yTo(0);

      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { dependencies: [reduced, y] },
  );

  return (
    <div ref={ref} className={cn("h-full", className)}>
      {children}
    </div>
  );
}
