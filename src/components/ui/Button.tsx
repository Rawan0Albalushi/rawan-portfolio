"use client";

import { useRef } from "react";
import Link from "next/link";
import { useMagnetic } from "@/components/motion/Magnetic";
import { cn } from "@/lib/utils/cn";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  external?: boolean;
  download?: boolean | string;
  magnetic?: boolean;
};

const variants = {
  primary:
    "btn-shine bg-burgundy text-soft-white hover:bg-dark-burgundy border border-burgundy hover:shadow-[0_14px_28px_-14px_rgba(107,31,50,0.65)]",
  secondary:
    "btn-shine bg-charcoal text-soft-white hover:bg-charcoal/90 border border-charcoal",
  ghost: "bg-transparent text-burgundy hover:bg-burgundy/5 border border-transparent",
  outline:
    "bg-transparent text-charcoal border border-charcoal/20 hover:border-burgundy hover:text-burgundy",
};

const sizes = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-6 py-3.5 text-base",
  lg: "px-8 py-4 text-base",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  onClick,
  disabled,
  type = "button",
  external,
  download,
  magnetic,
}: ButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const magneticEnabled = magnetic ?? (variant === "primary" || variant === "outline");
  useMagnetic(ref, {
    enabled: magneticEnabled && !disabled,
    strength: size === "lg" ? 0.32 : 0.24,
  });

  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-300 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy disabled:opacity-50 disabled:pointer-events-none active:translate-y-0 active:scale-[0.985]",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    if (external) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...(download
            ? { download: download === true ? true : download }
            : {})}
        >
          {children}
        </a>
      );
    }
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
