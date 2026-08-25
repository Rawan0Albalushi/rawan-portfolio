"use client";

import { useEffect, useRef } from "react";
import { ReactLenis } from "lenis/react";
import type { LenisRef } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import "lenis/dist/lenis.css";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const sync = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(sync);
    gsap.ticker.lagSmoothing(0);

    let unsubscribe: (() => void) | undefined;
    const attach = () => {
      const lenis = lenisRef.current?.lenis;
      if (!lenis || unsubscribe) return;
      unsubscribe = lenis.on("scroll", ScrollTrigger.update);
    };
    attach();
    const frame = requestAnimationFrame(attach);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("resize", refresh);
    void document.fonts?.ready.then(refresh);

    return () => {
      cancelAnimationFrame(frame);
      unsubscribe?.();
      gsap.ticker.remove(sync);
      window.removeEventListener("resize", refresh);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.085,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.05,
        anchors: { offset: -96, duration: 1.2 },
        stopInertiaOnNavigate: true,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
