"use client";

import { useEffect, useRef, useState } from "react";
import { EASE, gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

declare global {
  interface Window {
    __RA_INTRO_DONE?: boolean;
  }
}

const SESSION_KEY = "ra-intro-shown";

export function hasPlayedIntro() {
  return (
    typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY) === "1"
  );
}

function markIntroComplete() {
  window.__RA_INTRO_DONE = true;
  window.dispatchEvent(new Event("ra:intro-complete"));
}

export function PageReveal() {
  const reduced = usePrefersReducedMotion();
  const overlayRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      if (!overlay) {
        markIntroComplete();
        return;
      }

      const skip =
        reduced ||
        (typeof window !== "undefined" &&
          sessionStorage.getItem(SESSION_KEY) === "1");

      if (skip) {
        gsap.set(overlay, { autoAlpha: 0 });
        sessionStorage.setItem(SESSION_KEY, "1");
        markIntroComplete();
        return;
      }

      const timeline = gsap.timeline({
        defaults: { ease: EASE.out },
        onComplete: () => {
          sessionStorage.setItem(SESSION_KEY, "1");
          gsap.set(overlay, { autoAlpha: 0 });
        },
      });

      gsap.set(overlay, { autoAlpha: 1, yPercent: 0 });
      if (markRef.current) gsap.set(markRef.current, { autoAlpha: 0, scale: 0.86 });
      if (lineRef.current) gsap.set(lineRef.current, { scaleX: 0 });

      timeline
        .to(markRef.current, { autoAlpha: 1, scale: 1, duration: 0.5 }, 0.04)
        .to(lineRef.current, { scaleX: 1, duration: 0.5, ease: EASE.expo }, 0.16)
        .add(markIntroComplete, 0.5)
        .to(overlay, { yPercent: -108, duration: 0.9, ease: EASE.mask }, 0.58);
    },
    { dependencies: [reduced] },
  );

  return (
    <div
      ref={overlayRef}
      className="pointer-events-none invisible fixed inset-0 z-[120] flex items-center justify-center bg-beige"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-5">
        <span
          ref={markRef}
          className="relative flex h-14 w-14 items-center justify-center"
        >
          <span className="absolute inset-0 rounded-full bg-burgundy" />
          <span className="absolute inset-[1.5px] rounded-full border border-gold/40" />
          <span className="relative font-display text-sm tracking-[0.18em] text-soft-white">
            RA
          </span>
        </span>
        <span ref={lineRef} className="h-px w-16 origin-center bg-gold/70" />
      </div>
    </div>
  );
}

export function useIntroReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onDone = () => setReady(true);
    window.addEventListener("ra:intro-complete", onDone);
    if (window.__RA_INTRO_DONE) {
      queueMicrotask(onDone);
    }
    return () => window.removeEventListener("ra:intro-complete", onDone);
  }, []);

  return ready;
}
