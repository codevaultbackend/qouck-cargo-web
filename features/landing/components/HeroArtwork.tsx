
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/* =========================================
   TYPES
========================================== */

interface AnimationMetrics {
  start: number;
  range: number;
  distance: number;
  smoothing: number;
  maxRotation: number;
  maxScale: number;
  artworkHeight: number;
  artworkWidth: number;
}

interface AnimationState {
  currentY: number;
  targetY: number;

  currentRotation: number;
  targetRotation: number;

  currentScale: number;
  targetScale: number;
}

/* =========================================
   CONSTANTS
========================================== */

const FRAME_DURATION = 1000 / 60;

const ARTWORK_WIDTH = 961;
const ARTWORK_HEIGHT = 2048;

/* =========================================
   UTILITIES
========================================== */

const clamp = (
  value: number,
  min: number,
  max: number
): number => Math.min(Math.max(value, min), max);

const readToken = (
  styles: CSSStyleDeclaration,
  name: string,
  fallback: number
): number => {
  const value = Number.parseFloat(
    styles.getPropertyValue(name)
  );

  return Number.isFinite(value)
    ? value
    : fallback;
};

/* =========================================
   HERO ARTWORK
========================================== */

export default function HeroArtwork() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const artworkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const artwork = artworkRef.current;

    if (!wrapper || !artwork) return;

    const hero =
      wrapper.closest<HTMLElement>("#hero");

    if (!hero) return;

    const content =
      hero.querySelector<HTMLElement>(
        "[data-hero-content]"
      );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const desktopQuery = window.matchMedia(
      "(min-width: 1024px)"
    );

    let frameId: number | null = null;
    let lastFrameTime = 0;

    let visible = true;
    let disposed = false;

    let lastAppliedHeight = -1;

    let metrics: AnimationMetrics = {
      start: 0,
      range: 1,
      distance: 0,
      smoothing: 0.085,
      maxRotation: 0,
      maxScale: 1,
      artworkHeight: 0,
      artworkWidth: 0,
    };

    const state: AnimationState = {
      currentY: 0,
      targetY: 0,

      currentRotation: 0,
      targetRotation: 0,

      currentScale: 1,
      targetScale: 1,
    };

    /* =========================================
       CALCULATE VISIBLE ARTWORK HEIGHT

       CSS transforms do not affect layout.

       Calculate the transformed bottom edge
       mathematically instead of measuring the
       DOM during every animation frame.

       Transform origin: top center.
    ========================================== */

    const getVisibleArtworkHeight = (): number => {
      const radians =
        (state.currentRotation * Math.PI) / 180;

      const scaledHeight =
        metrics.artworkHeight *
        state.currentScale;

      const scaledHalfWidth =
        (metrics.artworkWidth *
          state.currentScale) /
        2;

      const rotatedBottom =
        scaledHeight * Math.max(0, Math.cos(radians)) +
        scaledHalfWidth * Math.abs(Math.sin(radians));

      return Math.max(
        0,
        Math.ceil(
          rotatedBottom + state.currentY
        )
      );
    };

    /* =========================================
       APPLY TRANSFORM AND LAYOUT COMPENSATION

       Artwork:
       Receives GPU-friendly transforms.

       Wrapper:
       Reserves only the necessary visible height.

       Hero content:
       Never receives any animation changes.
    ========================================== */

    const applyTransform = () => {
      artwork.style.setProperty(
        "--crane-lift",
        `${state.currentY.toFixed(3)}px`
      );

      artwork.style.setProperty(
        "--crane-rotation",
        `${state.currentRotation.toFixed(3)}deg`
      );

      artwork.style.setProperty(
        "--crane-scale",
        state.currentScale.toFixed(4)
      );

      if (metrics.artworkHeight <= 0) {
        return;
      }

      const visibleHeight =
        getVisibleArtworkHeight();

      /*
       * Avoid unnecessary layout writes
       * when the rounded height is unchanged.
       */

      if (visibleHeight !== lastAppliedHeight) {
        wrapper.style.setProperty(
          "--hero-visible-artwork-height",
          `${visibleHeight}px`
        );

        lastAppliedHeight = visibleHeight;
      }
    };

    /* =========================================
       CANCEL ANIMATION FRAME
    ========================================== */

    const cancelFrame = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }

      lastFrameTime = 0;
    };

    /* =========================================
       RESET ANIMATION
    ========================================== */

    const reset = () => {
      cancelFrame();

      state.currentY = 0;
      state.targetY = 0;

      state.currentRotation = 0;
      state.targetRotation = 0;

      state.currentScale = 1;
      state.targetScale = 1;

      lastAppliedHeight = -1;

      applyTransform();
    };

    /* =========================================
       STABLE RESPONSIVE MEASUREMENT

       IMPORTANT:

       Never use the animated wrapper height
       to calculate animation distance.

       Never use the shrinking hero height
       to calculate animation progress.

       Always measure the original artwork.
    ========================================== */

    const measure = () => {
      if (disposed) return;

      const heroRect =
        hero.getBoundingClientRect();

      const wrapperRect =
        wrapper.getBoundingClientRect();

      const styles =
        window.getComputedStyle(wrapper);

      const heroTop =
        heroRect.top + window.scrollY;

      const artworkTop =
        wrapperRect.top + window.scrollY;

      const artworkWidth =
        artwork.offsetWidth;

      const artworkHeight =
        artwork.offsetHeight ||
        artworkWidth *
          (ARTWORK_HEIGHT / ARTWORK_WIDTH);

      const viewportHeight =
        window.innerHeight;

      const isDesktop =
        desktopQuery.matches;

      /* Existing design tokens */

      const liftRatio = clamp(
        readToken(
          styles,
          "--hero-lift-ratio",
          0.24
        ),
        0,
        1
      );

      const maxLift = Math.max(
        readToken(
          styles,
          "--hero-lift-max",
          320
        ),
        0
      );

      const smoothing = clamp(
        readToken(
          styles,
          "--hero-lift-smoothing",
          0.085
        ),
        0.01,
        1
      );

      const maxRotation = Math.max(
        readToken(
          styles,
          "--hero-lift-rotation",
          0.35
        ),
        0
      );

      const maxScale = Math.max(
        readToken(
          styles,
          "--hero-lift-scale",
          1
        ),
        1
      );

      const scrollRatio = clamp(
        readToken(
          styles,
          "--hero-lift-scroll-ratio",
          0.65
        ),
        0.1,
        1
      );

      /*
       * Preserve desktop crane movement.
       *
       * Limit mobile movement to the available
       * space between content and artwork.
       */

      const mobileGap = content
        ? Math.max(
            0,
            wrapperRect.top -
              content.getBoundingClientRect().bottom
          )
        : 24;

      const mobileLiftLimit = Math.min(
        40,
        Math.max(0, mobileGap - 8)
      );

      const distance = isDesktop
        ? Math.min(
            artworkHeight * liftRatio,
            maxLift
          )
        : Math.min(
            artworkHeight * liftRatio,
            maxLift,
            mobileLiftLimit
          );

      /*
       * Preserve existing animation start.
       */

      const start = isDesktop
        ? heroTop
        : Math.max(
            heroTop,
            artworkTop - viewportHeight * 0.85
          );

      /*
       * Stable animation range.
       *
       * Independent of compensated hero height.
       * Prevents shrinking-height feedback loops.
       */

      const range = Math.max(
        Math.min(
          artworkHeight * scrollRatio,
          viewportHeight *
            (isDesktop ? 0.85 : 0.75)
        ),
        1
      );

      metrics = {
        start,
        range,
        distance,
        smoothing,
        maxRotation,
        maxScale,
        artworkHeight,
        artworkWidth,
      };
    };

    /* =========================================
       CALCULATE SCROLL TARGET

       Original ease-out cubic animation.
    ========================================== */

    const calculateTarget = () => {
      const progress = clamp(
        (window.scrollY - metrics.start) /
          metrics.range,
        0,
        1
      );

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      state.targetY =
        -metrics.distance * easedProgress;

      state.targetRotation =
        Math.sin(progress * Math.PI) *
        metrics.maxRotation;

      state.targetScale =
        1 +
        (metrics.maxScale - 1) *
          easedProgress;
    };

    /* =========================================
       SNAP TO TARGET
    ========================================== */

    const snapToTarget = () => {
      state.currentY =
        state.targetY;

      state.currentRotation =
        state.targetRotation;

      state.currentScale =
        state.targetScale;

      applyTransform();
    };

    /* =========================================
       ANIMATION FRAME

       Frame-rate-independent smoothing.
    ========================================== */

    const animate = (timestamp: number) => {
      frameId = null;

      if (
        disposed ||
        !visible ||
        reducedMotion.matches ||
        document.visibilityState === "hidden"
      ) {
        lastFrameTime = 0;
        return;
      }

      const deltaTime = lastFrameTime
        ? Math.min(
            timestamp - lastFrameTime,
            50
          )
        : FRAME_DURATION;

      lastFrameTime = timestamp;

      const interpolation =
        1 -
        Math.pow(
          1 - metrics.smoothing,
          deltaTime / FRAME_DURATION
        );

      state.currentY +=
        (state.targetY - state.currentY) *
        interpolation;

      state.currentRotation +=
        (
          state.targetRotation -
          state.currentRotation
        ) * interpolation;

      state.currentScale +=
        (
          state.targetScale -
          state.currentScale
        ) * interpolation;

      const settled =
        Math.abs(
          state.targetY - state.currentY
        ) < 0.05 &&
        Math.abs(
          state.targetRotation -
            state.currentRotation
        ) < 0.001 &&
        Math.abs(
          state.targetScale -
            state.currentScale
        ) < 0.0001;

      if (settled) {
        /*
         * Ensure the final animation frame
         * reserves the final artwork height.
         *
         * No stale whitespace after settling.
         */

        snapToTarget();

        lastFrameTime = 0;

        return;
      }

      applyTransform();

      frameId =
        window.requestAnimationFrame(animate);
    };

    /* =========================================
       REQUEST ANIMATION
    ========================================== */

    const requestAnimation = () => {
      if (
        disposed ||
        !visible ||
        reducedMotion.matches ||
        document.visibilityState === "hidden" ||
        frameId !== null
      ) {
        return;
      }

      frameId =
        window.requestAnimationFrame(animate);
    };

    /* =========================================
       SCROLL EVENT
    ========================================== */

    const handleScroll = () => {
      if (
        disposed ||
        reducedMotion.matches
      ) {
        return;
      }

      calculateTarget();

      if (!visible) {
        return;
      }

      requestAnimation();
    };

    /* =========================================
       RESPONSIVE RESIZE
    ========================================== */

    const handleResize = () => {
      if (disposed) return;

      measure();

      lastAppliedHeight = -1;

      if (reducedMotion.matches) {
        reset();
        return;
      }

      calculateTarget();

      if (!visible) {
        cancelFrame();
        snapToTarget();
        return;
      }

      applyTransform();
      requestAnimation();
    };

    /* =========================================
       REDUCED MOTION
    ========================================== */

    const handleMotionChange = () => {
      if (disposed) return;

      measure();

      if (reducedMotion.matches) {
        reset();
        return;
      }

      calculateTarget();

      if (!visible) {
        snapToTarget();
        return;
      }

      requestAnimation();
    };

    /* =========================================
       PAGE VISIBILITY
    ========================================== */

    const handleVisibilityChange = () => {
      if (disposed) return;

      if (
        document.visibilityState === "hidden"
      ) {
        cancelFrame();
        return;
      }

      handleResize();
    };

    /* =========================================
       VIEWPORT OPTIMIZATION
    ========================================== */

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              if (disposed || !entry) return;

              visible = entry.isIntersecting;

              if (!visible) {
                cancelFrame();

                if (!reducedMotion.matches) {
                  calculateTarget();
                  snapToTarget();
                }

                return;
              }

              measure();

              if (reducedMotion.matches) {
                reset();
                return;
              }

              calculateTarget();
              requestAnimation();
            },
            {
              rootMargin: "200px 0px",
              threshold: 0,
            }
          )
        : null;

    /* =========================================
       RESIZE OBSERVER

       CRITICAL FIX:

       Do not observe hero or artwork wrapper.

       Their heights intentionally change
       during layout compensation.

       Observe only stable content and the
       original untransformed artwork.
    ========================================== */

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleResize)
        : null;

    /* =========================================
       INITIALIZATION
    ========================================== */

    measure();

    if (reducedMotion.matches) {
      reset();
    } else {
      calculateTarget();
      snapToTarget();
    }

    intersectionObserver?.observe(hero);

    resizeObserver?.observe(artwork);

    if (content) {
      resizeObserver?.observe(content);
    }

    /* =========================================
       EVENT LISTENERS
    ========================================== */

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleResize,
      { passive: true }
    );

    window.addEventListener(
      "pageshow",
      handleResize
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    desktopQuery.addEventListener(
      "change",
      handleResize
    );

    reducedMotion.addEventListener(
      "change",
      handleMotionChange
    );

    /* =========================================
       CLEANUP
    ========================================== */

    return () => {
      disposed = true;

      cancelFrame();

      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      window.removeEventListener(
        "pageshow",
        handleResize
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      desktopQuery.removeEventListener(
        "change",
        handleResize
      );

      reducedMotion.removeEventListener(
        "change",
        handleMotionChange
      );

      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();

      artwork.style.removeProperty(
        "--crane-lift"
      );

      artwork.style.removeProperty(
        "--crane-rotation"
      );

      artwork.style.removeProperty(
        "--crane-scale"
      );

      wrapper.style.removeProperty(
        "--hero-visible-artwork-height"
      );
    };
  }, []);

  /* =========================================
     RENDER
  ========================================== */

  return (
    <div
      ref={wrapperRef}
      data-hero-artwork-wrapper
      className="
        pointer-events-none
        relative
        isolate
        z-10

        mx-auto
        w-[var(--hero-fluid-artwork)]
        min-w-0
        max-w-full
        min-h-0
        self-start

        aspect-[961/2048]
        h-[var(--hero-visible-artwork-height,auto)]

        select-none
        [overflow-anchor:none]

        lg:col-start-1
        lg:row-start-1
        lg:mx-0
        lg:mr-[var(--hero-artwork-right)]
        lg:justify-self-end
      "
    >
      {/* =====================================
          INDEPENDENT ANIMATION LAYER

          Absolute positioning prevents the
          original image height from forcing
          the wrapper to remain oversized.
      ====================================== */}

      <div
        ref={artworkRef}
        data-hero-artwork
        className="
          absolute
          top-0
          left-0
          w-full
          origin-top

          [--crane-lift:0px]
          [--crane-rotation:0deg]
          [--crane-scale:1]

          [transform:translate3d(0,var(--crane-lift),0)_rotate(var(--crane-rotation))_scale(var(--crane-scale))]

          will-change-transform
          backface-hidden

          motion-reduce:transform-none!
          motion-reduce:will-change-auto
        "
      >
        <Image
          src="/images/landing/hero-phone.png"
          alt="Quick Cargo booking application displayed on a smartphone suspended from a cargo crane"
          width={ARTWORK_WIDTH}
          height={ARTWORK_HEIGHT}
          sizes="
            (max-width: 359px) 72vw,
            (max-width: 479px) 72vw,
            (max-width: 767px) 65vw,
            (max-width: 1023px) 46vw,
            (max-width: 1279px) 36vw,
            (max-width: 2048px) 37vw,
            758px
          "
          priority
          draggable={false}
          className="
            block
            h-auto
            w-full
            aspect-[961/2048]
            select-none
            object-contain
            object-top
          "
        />
      </div>
    </div>
  );
}
