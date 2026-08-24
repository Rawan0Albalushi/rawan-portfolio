"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { easeOutExpo, fadeUp, inView, stagger } from "@/lib/motion";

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
};

export function FadeIn({
  children,
  className,
  delay = 0,
  y = 28,
}: FadeInProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : delay, ease: easeOutExpo }}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function Stagger({ children, className, delay = 0.04 }: StaggerProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? "show" : "hidden"}
      whileInView="show"
      viewport={inView}
      variants={{
        hidden: stagger.hidden,
        show: {
          transition: {
            staggerChildren: reduced ? 0 : 0.09,
            delayChildren: reduced ? 0 : delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={reduced ? { hidden: fadeUp.show, show: fadeUp.show } : fadeUp}
    >
      {children}
    </motion.div>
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
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={cn("h-full", className)}
      whileHover={reduced ? undefined : { y }}
      transition={{ duration: 0.4, ease: easeOutExpo }}
    >
      {children}
    </motion.div>
  );
}
