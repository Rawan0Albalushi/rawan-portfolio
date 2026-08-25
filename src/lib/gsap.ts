"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

gsap.config({ nullTargetWarn: false });

ScrollTrigger.config({
  ignoreMobileResize: true,
});

export const EASE = {
  out: "power3.out",
  expo: "expo.out",
  mask: "power4.inOut",
  inOut: "power3.inOut",
  soft: "power2.out",
} as const;

export const DURATION = {
  fast: 0.4,
  base: 0.75,
  cinematic: 1.1,
} as const;

export function originInlineStart(dir?: string) {
  return dir === "rtl" ? "right center" : "left center";
}

export function isFinePointer() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function isDesktopViewport() {
  return window.matchMedia("(min-width: 1024px)").matches;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, useGSAP, ScrollTrigger };
