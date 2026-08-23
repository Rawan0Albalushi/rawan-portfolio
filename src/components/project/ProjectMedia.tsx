import { Lock } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { Project } from "@/types";

export type MediaFrame = "browser" | "stage";

export function getHostname(url?: string): string {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function getProjectMediaFrame(project: Project): MediaFrame {
  return project.mediaFrame ?? (project.videoFit === "cover" ? "browser" : "stage");
}

type ProjectMediaFrameProps = {
  children: React.ReactNode;
  frame?: MediaFrame;
  url?: string;
  className?: string;
  mediaClassName?: string;
  compact?: boolean;
};

export function ProjectMediaFrame({
  children,
  frame = "stage",
  url,
  className,
  mediaClassName,
  compact = false,
}: ProjectMediaFrameProps) {
  const hostname = getHostname(url);

  if (frame === "browser") {
    return (
      <div
        className={cn(
          "overflow-hidden rounded-2xl border border-charcoal/10 bg-[#14090c] shadow-[0_28px_70px_-24px_rgba(31,31,31,0.42)]",
          className,
        )}
      >
        <div
          className={cn(
            "flex items-center gap-3 border-b border-white/8 bg-[#2a181c]",
            compact ? "px-3 py-2" : "px-3.5 py-2.5",
          )}
          dir="ltr"
        >
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="mx-auto flex min-w-0 max-w-[min(100%,22rem)] flex-1 items-center justify-center rounded-md bg-black/25 px-3 py-1">
            {hostname ? (
              <span className="flex min-w-0 items-center gap-1.5 text-[11px] tracking-wide text-white/55">
                <Lock className="h-3 w-3 shrink-0 text-white/35" aria-hidden="true" />
                <span className="truncate">{hostname}</span>
              </span>
            ) : (
              <span className="h-1.5 w-24 rounded-full bg-white/15" />
            )}
          </div>
          <div className="w-[38px] shrink-0" aria-hidden="true" />
        </div>
        <div
          className={cn(
            "relative aspect-[16/10] overflow-hidden project-stage",
            mediaClassName,
          )}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-charcoal/10 project-stage shadow-[0_28px_70px_-24px_rgba(31,31,31,0.42)]",
        className,
      )}
    >
      <div className={cn("relative aspect-[16/10] overflow-hidden", mediaClassName)}>
        {children}
      </div>
    </div>
  );
}
