import { cn } from "@/lib/utils/cn";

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
  return (
    <div
      className={cn(
        "mb-14 md:mb-20",
        align === "center" && "text-center mx-auto max-w-2xl",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 mb-5",
          align === "center" && "justify-center",
        )}
      >
        {number && (
          <span className="text-gold text-sm font-medium tracking-[0.16em] uppercase">
            {number}
          </span>
        )}
        <span className="text-burgundy text-sm font-medium tracking-[0.18em] uppercase">
          {label}
        </span>
        <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
      </div>
      <h2
        id={headingId}
        className="font-display text-3xl md:text-4xl lg:text-[2.9rem] text-charcoal leading-[1.25] tracking-tight max-w-3xl"
      >
        {heading}
      </h2>
      {subheading && (
        <p className="mt-5 text-charcoal/80 text-base md:text-lg leading-relaxed max-w-2xl">
          {subheading}
        </p>
      )}
    </div>
  );
}
