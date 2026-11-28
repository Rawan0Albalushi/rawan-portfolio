import type { LucideIcon } from "lucide-react";
import { iconFor } from "@/lib/marks";
import { cn } from "@/lib/utils/cn";

const sizeClass = {
  sm: "h-9 w-9",
  md: "h-12 w-12",
} as const;

const glyphClass = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
} as const;

type MarkProps = {
  icon?: LucideIcon;
  children?: React.ReactNode;
  size?: keyof typeof sizeClass;
  tone?: "ink" | "beige" | "dark";
  className?: string;
};

export function Mark({
  icon: Icon,
  children,
  size = "md",
  tone = "ink",
  className,
}: MarkProps) {
  return (
    <span
      className={cn(
        "seal",
        sizeClass[size],
        tone === "beige" && "seal-beige",
        tone === "dark" && "seal-dark",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="seal-ring">
        <circle cx="24" cy="24" r="22" pathLength="100" />
      </svg>
      <span
        className={cn(
          "seal-glyph",
          !Icon && "font-display text-[0.8rem] leading-none tracking-wide text-gold",
        )}
      >
        {Icon ? (
          <Icon className={glyphClass[size]} strokeWidth={1.6} />
        ) : (
          children
        )}
      </span>
    </span>
  );
}

export function Glyph({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <Icon
      className={cn("h-4 w-4 shrink-0", className)}
      strokeWidth={1.6}
      aria-hidden="true"
    />
  );
}

export function LabelIcon({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const Icon = iconFor(label);
  if (!Icon) return null;
  return <Glyph icon={Icon} className={className} />;
}
