"use client";

import { useRef } from "react";
import { gsap, isDesktopViewport, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils/cn";

export function Parallax({
  children,
  className,
  speed = 40,
  disabledOnMobile = true,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  disabledOnMobile?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;

      const desktop = isDesktopViewport();
      const amount = desktop ? speed : disabledOnMobile ? 0 : speed * 0.35;
      if (!amount) return;

      gsap.fromTo(
        el,
        { y: -amount * 0.35 },
        {
          y: amount,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        },
      );
    },
    { dependencies: [reduced, speed, disabledOnMobile] },
  );

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
