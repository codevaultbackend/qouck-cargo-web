"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import { cn } from "@/lib/utils";

interface PlatformMediaProps {
  poster: string;
  animation: string;
  alt: string;
  sizes?: string;
  active?: boolean;
  className?: string;
  imageClassName?: string;
}

/* =========================================
   GIF REPLAY URL

   Each new activation receives a unique URL
   to restart GIF playback.

   Preserve existing query parameters.
========================================== */

function createReplayUrl(
  source: string,
  replayId: number
): string {
  const hashIndex = source.indexOf("#");

  const base =
    hashIndex === -1
      ? source
      : source.slice(0, hashIndex);

  const hash =
    hashIndex === -1
      ? ""
      : source.slice(hashIndex);

  const separator = base.includes("?")
    ? "&"
    : "?";

  return (
    `${base}${separator}replay=${replayId}${hash}`
  );
}

/* =========================================
   PLATFORM MEDIA
========================================== */

export default function PlatformMedia({
  poster,
  animation,
  alt,
  sizes = "100vw",
  active = false,
  className,
  imageClassName,
}: PlatformMediaProps) {
  const [reducedMotion, setReducedMotion] =
    useState(true);

  const [manualPlaying, setManualPlaying] =
    useState(false);

  const [animationSrc, setAnimationSrc] =
    useState<string | null>(null);

  const [loadedSrc, setLoadedSrc] =
    useState<string | null>(null);

  const replayIdRef = useRef(0);

  const pointerTypeRef = useRef<string>("");

  const shouldPlay =
    !reducedMotion &&
    (active || manualPlaying);

  const animationReady =
    shouldPlay &&
    animationSrc !== null &&
    loadedSrc === animationSrc;

  /* =====================================
     REDUCED MOTION PREFERENCE
  ====================================== */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const syncPreference = () => {
      setReducedMotion(mediaQuery.matches);

      if (mediaQuery.matches) {
        setManualPlaying(false);
      }
    };

    syncPreference();

    mediaQuery.addEventListener(
      "change",
      syncPreference
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        syncPreference
      );
    };
  }, []);

  /* =====================================
     START / STOP GIF

     PNG remains visible while GIF loads.
  ====================================== */

  useEffect(() => {
    if (!shouldPlay) {
      setAnimationSrc(null);
      setLoadedSrc(null);

      return;
    }

    replayIdRef.current += 1;

    const replayId =
      Date.now() * 1000 +
      replayIdRef.current;

    const nextSource = createReplayUrl(
      animation,
      replayId
    );

    setLoadedSrc(null);
    setAnimationSrc(nextSource);
  }, [shouldPlay, animation]);

  /* =====================================
     STOP MANUAL PLAYBACK WHEN PAGE
     BECOMES HIDDEN
  ====================================== */

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        setManualPlaying(false);
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);

  /* =====================================
     TOUCH / KEYBOARD INTERACTION
  ====================================== */

  const togglePlayback = () => {
    if (reducedMotion) return;

    setManualPlaying((previous) => !previous);
  };

  return (
    <div
      className={cn(
        "relative isolate",
        "block min-w-0",

        "select-none",
        className
      )}
    >
      {/* ===================================
          STATIC POSTER

          Always mounted to prevent blank
          frames during GIF loading.
      ==================================== */}

      <Image
        src={poster}
        alt={alt}
        fill
        sizes={sizes}
        draggable={false}
        className={cn(
          "pointer-events-none",
          "select-none",
          "object-contain",

          "transition-opacity duration-150",
          "motion-reduce:transition-none",

          imageClassName,

          animationReady
            ? "opacity-0"
            : "opacity-100"
        )}
      />

      {/* ===================================
          ANIMATED GIF

          Unoptimized preserves the original
          animated GIF format.
      ==================================== */}

      {shouldPlay && animationSrc && (
        <Image
          key={animationSrc}
          src={animationSrc}
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          loading="eager"
          draggable={false}
          onLoad={() => {
            setLoadedSrc(animationSrc);
          }}
          onError={() => {
            setLoadedSrc(null);
          }}
          className={cn(
            "pointer-events-none",
            "select-none",
            "object-contain",

            "transition-opacity duration-150",
            "motion-reduce:transition-none",

            imageClassName,

            animationReady
              ? "opacity-100"
              : "opacity-0"
          )}
        />
      )}

      {/* ===================================
          ACCESSIBLE INTERACTION LAYER

          Desktop mouse:
          Card hover controls animation.

          Mobile / touch:
          Tap artwork to toggle animation.

          Keyboard:
          Enter or Space toggles playback.
      ==================================== */}

      {!reducedMotion && (
        <button
          type="button"
          aria-label={
            shouldPlay
              ? `Stop animation: ${alt}`
              : `Play animation: ${alt}`
          }
          aria-pressed={shouldPlay}
          onPointerDown={(event) => {
            pointerTypeRef.current =
              event.pointerType;
          }}
          onClick={(event) => {
            const isKeyboard =
              event.detail === 0;

            const isTouch =
              pointerTypeRef.current === "touch" ||
              pointerTypeRef.current === "pen";

            const supportsHover =
              window.matchMedia(
                "(any-hover: hover)"
              ).matches;

            if (
              isKeyboard ||
              isTouch ||
              !supportsHover
            ) {
              togglePlayback();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setManualPlaying(false);
            }
          }}
          onBlur={() => {
            setManualPlaying(false);
          }}
          className="
            absolute
            inset-0
            z-20

            size-full
            cursor-pointer
            touch-manipulation

            rounded-lg
            bg-transparent

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-inset
            focus-visible:ring-black
          "
        />
      )}
    </div>
  );
}