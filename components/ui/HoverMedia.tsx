
"use client";

import Image from "next/image";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type MouseEvent,
} from "react";

import { cn } from "@/lib/utils";

/* =========================================================
   TYPES
========================================================= */

interface HoverMediaProps {
  poster: string;
  animation: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
}

type MediaType = "gif" | "video" | "unsupported";

/* =========================================================
   MEDIA FORMAT DETECTION
========================================================= */

function getMediaType(source: string): MediaType {
  const path = source.split(/[?#]/)[0].toLowerCase();

  if (path.endsWith(".gif")) {
    return "gif";
  }

  if (
    path.endsWith(".mp4") ||
    path.endsWith(".webm")
  ) {
    return "video";
  }

  return "unsupported";
}

/* =========================================================
   HOVER MEDIA CONTENT
========================================================= */

function HoverMediaContent({
  poster,
  animation,
  alt,
  className,
  imageClassName,
  sizes = "100vw",
}: HoverMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const pointerTypeRef = useRef<string>("");

  const [hovered, setHovered] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);

  const [hoverSuppressed, setHoverSuppressed] =
    useState(false);

  const [canHover, setCanHover] = useState(false);
  const [reducedMotion, setReducedMotion] =
    useState(true);

  const [isVisible, setIsVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  const [hasRequested, setHasRequested] =
    useState(false);

  const [mediaReady, setMediaReady] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);
  const [posterFailed, setPosterFailed] =
    useState(false);

  const mediaType = getMediaType(animation);

  /* =======================================================
     RESET INTERACTION
  ======================================================= */

  const resetInteraction = useCallback(() => {
    setHovered(false);
    setManualPlay(false);
    setHoverSuppressed(false);
  }, []);

  /* =======================================================
     RELEASE ANIMATED MEDIA

     Used when the artwork leaves the viewport,
     the browser tab is hidden, or motion is disabled.
  ======================================================= */

  const releaseMedia = useCallback(() => {
    resetInteraction();

    setHasRequested(false);
    setMediaReady(false);

    videoRef.current?.pause();
  }, [resetInteraction]);

  /* =======================================================
     DEVICE CAPABILITIES

     any-hover supports hybrid laptops and devices
     with an additional mouse or trackpad.
  ======================================================= */

  useEffect(() => {
    const hoverQuery = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine)"
    );

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateCapabilities = () => {
      setCanHover(hoverQuery.matches);
      setReducedMotion(motionQuery.matches);

      if (motionQuery.matches) {
        releaseMedia();
      }

      if (!hoverQuery.matches) {
        setHovered(false);
      }
    };

    updateCapabilities();

    hoverQuery.addEventListener(
      "change",
      updateCapabilities
    );

    motionQuery.addEventListener(
      "change",
      updateCapabilities
    );

    return () => {
      hoverQuery.removeEventListener(
        "change",
        updateCapabilities
      );

      motionQuery.removeEventListener(
        "change",
        updateCapabilities
      );
    };
  }, [releaseMedia]);

  /* =======================================================
     VIEWPORT VISIBILITY
  ======================================================= */

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;

        setIsVisible(visible);

        if (!visible) {
          releaseMedia();
        }
      },
      {
        threshold: 0,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [releaseMedia]);

  /* =======================================================
     BROWSER TAB VISIBILITY
  ======================================================= */

  useEffect(() => {
    const handleVisibility = () => {
      const visible =
        document.visibilityState === "visible";

      setPageVisible(visible);

      if (!visible) {
        releaseMedia();
      }
    };

    handleVisibility();

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
    };
  }, [releaseMedia]);

  /* =======================================================
     PLAYBACK STATE
  ======================================================= */

  const canAnimate =
    mediaType !== "unsupported" &&
    !reducedMotion &&
    !mediaFailed;

  const wantsAnimation =
    manualPlay ||
    (canHover && hovered && !hoverSuppressed);

  const shouldAnimate =
    canAnimate &&
    isVisible &&
    pageVisible &&
    wantsAnimation;

  const shouldMountMedia =
    canAnimate &&
    isVisible &&
    pageVisible &&
    (hasRequested || shouldAnimate);

  const showAnimation =
    shouldAnimate &&
    mediaReady;

  /* =======================================================
     VIDEO PLAYBACK

     - Starts only when requested.
     - Waits for actual playback before revealing.
     - Pauses when interaction ends.
     - Handles interrupted play() promises.
     - Never uses autoplay on initial page load.
  ======================================================= */

  useEffect(() => {
    if (mediaType !== "video") return;

    const video = videoRef.current;

    if (!video) return;

    if (!shouldAnimate) {
      video.pause();
      return;
    }

    let cancelled = false;

    const playVideo = async () => {
      try {
        video.muted = true;

        await video.play();

        if (cancelled) return;
      } catch (error) {
        if (cancelled) return;

        if (
          error instanceof DOMException &&
          error.name === "AbortError"
        ) {
          return;
        }

        // Keep the poster visible if playback is blocked.
        setMediaReady(false);

        if (process.env.NODE_ENV === "development") {
          console.warn(
            `[HoverMedia] Video playback could not start: ${animation}`,
            error
          );
        }
      }
    };

    void playVideo();

    return () => {
      cancelled = true;
      video.pause();
    };
  }, [
    mediaType,
    animation,
    shouldAnimate,
    shouldMountMedia,
  ]);

  /* =======================================================
     MEDIA FAILURE HANDLING
  ======================================================= */

  const handleMediaError = useCallback(() => {
    setMediaFailed(true);
    setMediaReady(false);

    resetInteraction();

    if (process.env.NODE_ENV === "development") {
      console.warn(
        `[HoverMedia] Unable to load animation: ${animation}`
      );
    }
  }, [animation, resetInteraction]);

  /* =======================================================
     POINTER INTERACTION
  ======================================================= */

  const handlePointerEnter = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (
      !canAnimate ||
      !canHover ||
      event.pointerType === "touch"
    ) {
      return;
    }

    setHasRequested(true);
    setHoverSuppressed(false);
    setHovered(true);
  };

  const handlePointerLeave = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType === "touch") return;

    // Do not destroy the loaded media.
    // Do not interrupt manually requested playback.
    setHovered(false);
    setHoverSuppressed(false);
  };

  /* =======================================================
     TOUCH AND KEYBOARD INTERACTION
  ======================================================= */

  const handleToggle = (
    event: MouseEvent<HTMLButtonElement>
  ) => {
    if (!canAnimate) return;

    const isKeyboardInteraction = event.detail === 0;

    const isTouchInteraction =
      pointerTypeRef.current === "touch";

    // Desktop mouse interaction is already controlled
    // by hover. Avoid competing click/hover states.
    if (
      canHover &&
      !isKeyboardInteraction &&
      !isTouchInteraction
    ) {
      return;
    }

    if (shouldAnimate) {
      setManualPlay(false);
      setHoverSuppressed(true);
      return;
    }

    setHasRequested(true);
    setHoverSuppressed(false);
    setManualPlay(true);
  };

  /* =======================================================
     SHARED MEDIA STYLING

     Poster, GIF and video use exactly the same
     positioning, object-fit and transform classes.
  ======================================================= */

  const sharedMediaClasses = cn(
    "pointer-events-none absolute inset-0",
    "h-full w-full select-none",
    "object-contain object-center",
    imageClassName
  );

  const transitionClasses = cn(
    "transition-opacity duration-300 ease-out",
    "motion-reduce:transition-none"
  );

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={resetInteraction}
      className={cn(
        "relative isolate select-none",
        className
      )}
    >
      {/* STATIC POSTER */}

      {!posterFailed ? (
        <Image
          src={poster}
          alt={alt}
          fill
          sizes={sizes}
          draggable={false}
          onError={() => setPosterFailed(true)}
          className={cn(
            sharedMediaClasses,
            transitionClasses,

            showAnimation
              ? "opacity-0"
              : "opacity-100"
          )}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={cn(
            "absolute inset-0",
            "flex items-center justify-center",
            "text-body-small text-text-secondary",
            transitionClasses,

            showAnimation
              ? "opacity-0"
              : "opacity-100"
          )}
        >
          Image unavailable
        </div>
      )}

      {/* GIF ANIMATION */}

      {shouldMountMedia && mediaType === "gif" && (
        <Image
          src={animation}
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          loading="eager"
          sizes={sizes}
          draggable={false}
          onLoad={() => setMediaReady(true)}
          onError={handleMediaError}
          className={cn(
            sharedMediaClasses,
            transitionClasses,

            showAnimation
              ? "opacity-100"
              : "opacity-0"
          )}
        />
      )}

      {/* MP4 / WEBM ANIMATION */}

      {shouldMountMedia && mediaType === "video" && (
        <video
          ref={videoRef}
          src={animation}
          aria-hidden="true"
          tabIndex={-1}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => setMediaReady(true)}
          onWaiting={() => setMediaReady(false)}
          onError={handleMediaError}
          className={cn(
            sharedMediaClasses,
            transitionClasses,

            showAnimation
              ? "opacity-100"
              : "opacity-0"
          )}
        />
      )}

      {/* ACCESSIBLE INTERACTION LAYER */}

      {canAnimate && (
        <button
          type="button"
          aria-label={
            shouldAnimate
              ? `Stop animation: ${alt}`
              : `Play animation: ${alt}`
          }
          aria-pressed={shouldAnimate}
          onPointerDown={(event) => {
            pointerTypeRef.current = event.pointerType;
          }}
          onClick={handleToggle}
          onBlur={() => {
            setManualPlay(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();

              setManualPlay(false);
              setHoverSuppressed(true);
            }
          }}
          className={cn(
            "absolute inset-0 z-10",
            "h-full w-full",
            "cursor-pointer touch-manipulation",
            "rounded-card border-0 bg-transparent p-0",
            "focus-visible:outline-2",
            "focus-visible:outline-offset-[-4px]",
            "focus-visible:outline-black"
          )}
        />
      )}
    </div>
  );
}

/* =========================================================
   PUBLIC COMPONENT

   Reset internal playback state automatically if
   the poster or animation source changes.

   Existing HoverMedia usages remain compatible.
========================================================= */

export default function HoverMedia(
  props: HoverMediaProps
) {
  return (
    <HoverMediaContent
      key={`${props.poster}:${props.animation}`}
      {...props}
    />
  );
}
