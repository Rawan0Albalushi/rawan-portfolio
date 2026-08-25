"use client";

import { useRef, useState } from "react";
import { DURATION, EASE, gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

type CountUpProps = {
  value: string;
  className?: string;
};

export function CountUp({ value, className }: CountUpProps) {
  const numeric = value.match(/^(\d+)(.*)$/);
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(numeric ? `0${numeric[2]}` : value);

  useGSAP(
    () => {
      const match = value.match(/^(\d+)(.*)$/);
      const el = ref.current;
      if (!match || !el || reduced) return;

      const target = Number(match[1]);
      const suffix = match[2];
      const state = { val: 0 };

      gsap.to(state, {
        val: target,
        duration: DURATION.cinematic + 0.25,
        ease: EASE.expo,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => setDisplay(`${Math.round(state.val)}${suffix}`),
      });
    },
    { dependencies: [reduced, value] },
  );

  if (!numeric || reduced) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
