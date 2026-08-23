import Link from "next/link";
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
};

const variants = {
  primary:
    "bg-burgundy text-soft-white hover:bg-dark-burgundy border border-burgundy",
  secondary:
    "bg-charcoal text-soft-white hover:bg-charcoal/90 border border-charcoal",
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
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-300 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    if (external) {
      return (
        <a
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
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
