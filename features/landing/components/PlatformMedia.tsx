"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

interface PlatformMediaProps {
  poster: string;
  animation: string;
  alt: string;
  sizes?: string;
  active?: boolean;
  onToggle?: () => void;
  className?: string;
  imageClassName?: string;
}

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(motionQuery).matches;
}

function getServerSnapshot() {
  return true;
}

// Each activation mounts a fresh GIF session, without remounting the poster.
function GifSession({ animation, imageClassName }: Pick<PlatformMediaProps, "animation" | "imageClassName">) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={animation}
      alt=""
      aria-hidden="true"
      draggable={false}
      data-gif-ready={ready ? "true" : "false"}
      onLoad={() => setReady(true)}
      onError={() => {
        setFailed(true);
        console.warn(`[PlatformMedia] GIF failed to load: ${animation}`);
      }}
      className={cn(
        "pointer-events-none absolute inset-0 block size-full select-none object-contain",
        imageClassName,
        ready ? "opacity-100" : "opacity-0"
      )}
    />
  );
}

export default function PlatformMedia({
  poster, animation, alt, sizes = "100vw", active = false,
  onToggle, className, imageClassName,
}: PlatformMediaProps) {
  const reducedMotion = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const playing = active && !reducedMotion;

  return (
    <div className={cn("group/media relative isolate block min-w-0 select-none", className)}>
      <Image
        src={poster}
        alt={alt}
        fill
        sizes={sizes}
        draggable={false}
        className={cn(
          "pointer-events-none select-none object-contain",
          "group-has-[[data-gif-ready=true]]/media:opacity-0",
          imageClassName
        )}
      />
      {playing && <GifSession key={animation} animation={animation} imageClassName={imageClassName} />}
      {!reducedMotion && onToggle && (
        <button
          type="button"
          aria-label={`Toggle animation: ${alt}`}
          aria-pressed={playing}
          onClick={onToggle}
          className="absolute inset-0 z-20 size-full cursor-pointer touch-manipulation rounded-lg border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black"
        />
      )}
    </div>
  );
}
