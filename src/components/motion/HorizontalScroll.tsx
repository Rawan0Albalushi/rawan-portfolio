"use client";

import { useRef } from "react";
import { gsap, originInlineStart, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils/cn";

type HorizontalScrollProps = {
  children: React.ReactNode;
  header?: React.ReactNode;
  className?: string;
  trackClassName?: string;
};

export function HorizontalScroll({
  children,
  header,
  className,
  trackClassName,
}: HorizontalScrollProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { dir } = useLanguage();

  useGSAP(
    () => {
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!pin || !track || reduced) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        pin.setAttribute("data-horizontal", "true");
        const getDistance = () => Math.max(0, track.scrollWidth - pin.clientWidth);

        const tween = gsap.to(track, {
          x: () => (dir === "rtl" ? getDistance() : -getDistance()),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${Math.max(getDistance() * 1.05, window.innerHeight * 0.7)}`,
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                gsap.set(progressRef.current, { scaleX: self.progress });
              }
            },
          },
        });

        return () => {
          pin.removeAttribute("data-horizontal");
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { dependencies: [dir, reduced], revertOnUpdate: true },
  );

  return (
    <div ref={pinRef} className={cn("relative horizontal-pin", className)}>
      {header}
      <div className="horizontal-viewport">
        <div
          ref={trackRef}
          className={cn(
            "horizontal-track flex flex-col gap-7 md:grid md:grid-cols-2 md:gap-8 px-6 lg:px-8",
            trackClassName,
          )}
        >
          {children}
        </div>
      </div>
      <div
        className="horizontal-progress pointer-events-none absolute inset-x-[max(2rem,calc((100vw-80rem)/2+2rem))] bottom-8 hidden h-px bg-soft-white/10"
        aria-hidden="true"
      >
        <div
          ref={progressRef}
          className="h-full bg-gold/80"
          style={{
            transform: "scaleX(0)",
            transformOrigin: originInlineStart(dir),
          }}
        />
      </div>
    </div>
  );
}
