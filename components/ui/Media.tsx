
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface MediaProps {
  src: string;
  alt: string;
  poster?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fit?: "contain" | "cover";
}

export default function Media({
  src,
  alt,
  poster,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  fit = "contain",
}: MediaProps) {
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const query = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => setReducedMotion(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  const isVideo = /\.(mp4|webm)$/i.test(src);
  const isGif = /\.gif$/i.test(src);

  const mediaClass = cn(
    "h-full w-full",
    fit === "contain" ? "object-contain" : "object-cover"
  );

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {(isVideo || isGif) && reducedMotion && !poster ? (
        <div
          role="img"
          aria-label={alt}
          className="h-full w-full"
        />
      ) : isVideo && !reducedMotion ? (
        <video
          src={src}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label={alt}
          className={mediaClass}
        />
      ) : (
        <Image
          src={
            reducedMotion && (isGif || isVideo)
              ? poster!
              : src
          }
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          unoptimized={isGif}
          className={mediaClass}
        />
      )}
    </div>
  );
}
