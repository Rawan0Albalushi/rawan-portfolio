"use client";

import { useRef } from "react";
import { DURATION, EASE, gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils/cn";

export function MaskReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const media = mediaRef.current;
      if (!wrap || !media || reduced) return;

      const passed = wrap.getBoundingClientRect().top < window.innerHeight * 0.86;
      if (passed) {
        gsap.set(wrap, { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set(media, { scale: 1 });
        return;
      }

      gsap.set(wrap, { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(media, { scale: 1.1 });

      const timeline = gsap.timeline({
        delay,
        scrollTrigger: {
          trigger: wrap,
          start: "top 82%",
          once: true,
        },
      });

      timeline
        .to(wrap, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: DURATION.cinematic + 0.15,
          ease: EASE.mask,
        })
        .to(
          media,
          { scale: 1, duration: 1.35, ease: EASE.out },
          0,
        );
    },
    { dependencies: [delay, reduced] },
  );

  return (
    <div ref={wrapRef} className={cn("mask-reveal", className)}>
      <div ref={mediaRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
