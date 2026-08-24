"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { easeOutExpo, inView } from "@/lib/motion";

type SectionHeadingProps = {
  label: string;
  heading: string;
  subheading?: string;
  align?: "start" | "center";
  className?: string;
  number?: string;
  headingId?: string;
};

export function SectionHeading({
  label,
  heading,
  subheading,
  align = "start",
  className,
  number,
  headingId,
}: SectionHeadingProps) {
  const reduced = useReducedMotion();

  return (
    <div
      className={cn(
        "mb-14 md:mb-20",
        align === "center" && "text-center mx-auto max-w-2xl",
        className,
      )}
    >
      <motion.div
        className={cn(
          "flex items-center gap-3 mb-5",
          align === "center" && "justify-center",
        )}
        initial={reduced ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={inView}
        transition={{ duration: 0.55, ease: easeOutExpo }}
      >
        {number && (
          <span className="text-gold text-sm font-medium tracking-[0.16em] uppercase">
            {number}
          </span>
        )}
        <span className="text-burgundy text-sm font-medium tracking-[0.18em] uppercase">
          {label}
        </span>
        <motion.span
          className="h-px w-8 origin-start bg-gold/60"
          aria-hidden="true"
          initial={reduced ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={inView}
          transition={{ duration: 0.7, delay: 0.12, ease: easeOutExpo }}
        />
      </motion.div>
      <div className="overflow-hidden">
        <motion.h2
          id={headingId}
          className="font-display text-3xl md:text-4xl lg:text-[2.9rem] text-charcoal leading-[1.25] tracking-tight max-w-3xl"
          initial={reduced ? false : { y: "112%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={inView}
          transition={{ duration: 0.8, delay: 0.06, ease: easeOutExpo }}
        >
          {heading}
        </motion.h2>
      </div>
      {subheading && (
        <motion.p
          className="mt-5 text-charcoal/80 text-base md:text-lg leading-relaxed max-w-2xl"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 0.65, delay: 0.16, ease: easeOutExpo }}
        >
          {subheading}
        </motion.p>
      )}
    </div>
  );
}
