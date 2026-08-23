"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

type ProjectVideoProps = {
  src: string;
  poster?: string;
  title: string;
  className?: string;
  objectFit?: "contain" | "cover";
  preload?: "none" | "metadata" | "auto";
};

export function ProjectVideo({
  src,
  poster,
  title,
  className,
  objectFit = "contain",
  preload = "metadata",
}: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reduceMotion) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        if (entry.isIntersecting) {
          void videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion, src]);

  return (
    <video
      ref={videoRef}
      src={encodeURI(src)}
      poster={poster}
      muted
      loop
      playsInline
      preload={preload}
      disablePictureInPicture
      className={cn(
        "h-full w-full",
        objectFit === "cover" ? "object-cover" : "object-contain",
        className,
      )}
      aria-label={title}
    >
      {title}
    </video>
  );
}
