"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const ARTWORK_WIDTH = 961;
const ARTWORK_HEIGHT = 2048;

const FRAME_DURATION = 1000 / 60;

const HERO_PHONE_SIZES = [
  "(max-width: 639px) 300px",
  "(max-width: 1023px) 380px",
  "(max-width: 2048px) 34vw",
  "682px",
].join(", ");

interface AnimationMetrics {
  start: number;
  range: number;
  distance: number;
  smoothing: number;
  maxRotation: number;
  maxScale: number;
  width: number;
  height: number;
}

interface TransformState {
  y: number;
  rotation: number;
  scale: number;
}

function clamp(
  value: number,
  min: number,
  max: number
): number {
  return Math.min(Math.max(value, min), max);
}

function readToken(
  styles: CSSStyleDeclaration,
  name: string,
  fallback: number
): number {
  const value = Number.parseFloat(
    styles.getPropertyValue(name)
  );

  return Number.isFinite(value)
    ? value
    : fallback;
}

function createTransform(): TransformState {
  return {
    y: 0,
    rotation: 0,
    scale: 1,
  };
}

export default function HeroArtwork() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const artworkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const artwork = artworkRef.current;

    if (!wrapper || !artwork) return;

    const hero = wrapper.closest<HTMLElement>("#hero");

    if (!hero) return;

    const content = hero.querySelector<HTMLElement>(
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

    let disposed = false;
    let visible = true;
    let needsMeasure = true;

    let lastHeight = -1;
    let lastTransform = "";

    let current = createTransform();
    let target = createTransform();

    let metrics: AnimationMetrics = {
      start: 0,
      range: 1,
      distance: 0,
      smoothing: 0.085,
      maxRotation: 0,
      maxScale: 1,
      width: 0,
      height: 0,
    };

    /**
     * Read stable layout dimensions.
     *
     * Never derive animation progress from
     * the animated wrapper height.
     */
    function measure() {
      const heroRect = hero!.getBoundingClientRect();
      const wrapperRect = wrapper!.getBoundingClientRect();

      const styles = window.getComputedStyle(wrapper!);

      const width = artwork!.offsetWidth;

      const height =
        artwork!.offsetHeight ||
        width * (ARTWORK_HEIGHT / ARTWORK_WIDTH);

      const viewportHeight = window.innerHeight;
      const scrollY = window.scrollY;

      const isDesktop = desktopQuery.matches;

      const heroTop = heroRect.top + scrollY;
      const artworkTop = wrapperRect.top + scrollY;

      const liftRatio = clamp(
        readToken(styles, "--hero-lift-ratio", 0.24),
        0,
        1
      );

      const maxLift = Math.max(
        0,
        readToken(styles, "--hero-lift-max", 320)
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

      const maxRotation = clamp(
        readToken(
          styles,
          "--hero-lift-rotation",
          0.35
        ),
        0,
        5
      );

      const maxScale = Math.max(
        1,
        readToken(styles, "--hero-lift-scale", 1)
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

      const mobileGap = content
        ? Math.max(
            0,
            wrapperRect.top -
              content.getBoundingClientRect().bottom
          )
        : 24;

      const mobileLiftLimit = Math.min(
        40,
        Math.max(0, mobileGap - 12)
      );

      const distance = isDesktop
        ? Math.min(height * liftRatio, maxLift)
        : Math.min(
            height * liftRatio,
            maxLift,
            mobileLiftLimit
          );

      metrics = {
        start: isDesktop
          ? heroTop
          : Math.max(
              heroTop,
              artworkTop - viewportHeight * 0.85
            ),

        range: Math.max(
          1,
          Math.min(
            height * scrollRatio,
            viewportHeight *
              (isDesktop ? 0.85 : 0.75)
          )
        ),

        distance,

        smoothing,

        // Avoid artwork rotating into mobile content.
        maxRotation: isDesktop ? maxRotation : 0,

        // Prevent mobile artwork from growing into text.
        maxScale: isDesktop ? maxScale : 1,

        width,
        height,
      };

      needsMeasure = false;
    }

    /**
     * Calculate the scroll-driven target.
     * Original cubic ease-out is preserved.
     */
    function calculateTarget() {
      if (reducedMotion.matches) {
        target = createTransform();
        return;
      }

      const progress = clamp(
        (window.scrollY - metrics.start) /
          metrics.range,
        0,
        1
      );

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      target.y =
        -metrics.distance * easedProgress;

      target.rotation =
        Math.sin(progress * Math.PI) *
        metrics.maxRotation;

      target.scale =
        1 +
        (metrics.maxScale - 1) *
          easedProgress;
    }

    /**
     * Compute the transformed bottom edge.
     * No DOM measurement is needed per frame.
     */
    function getVisibleHeight(): number {
      const radians =
        (current.rotation * Math.PI) / 180;

      const scaledHeight =
        metrics.height * current.scale;

      const scaledHalfWidth =
        (metrics.width * current.scale) / 2;

      const bottom =
        scaledHeight *
          Math.max(0, Math.cos(radians)) +
        scaledHalfWidth *
          Math.abs(Math.sin(radians)) +
        current.y;

      return Math.max(0, Math.ceil(bottom));
    }

    /**
     * Write only changed values to the DOM.
     */
    function applyTransform() {
      const transform = [
        `translate3d(0, ${current.y.toFixed(3)}px, 0)`,
        `rotate(${current.rotation.toFixed(3)}deg)`,
        `scale(${current.scale.toFixed(4)})`,
      ].join(" ");

      if (transform !== lastTransform) {
        artwork!.style.transform = transform;
        lastTransform = transform;
      }

      if (metrics.height <= 0) return;

      const height = getVisibleHeight();

      if (height !== lastHeight) {
        wrapper!.style.setProperty(
          "--hero-visible-artwork-height",
          `${height}px`
        );

        lastHeight = height;
      }
    }

    function cancelFrame() {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }

      lastFrameTime = 0;
    }

    function snapToTarget() {
      current = { ...target };
      applyTransform();
    }

    function isSettled(): boolean {
      return (
        Math.abs(target.y - current.y) < 0.05 &&
        Math.abs(
          target.rotation - current.rotation
        ) < 0.001 &&
        Math.abs(
          target.scale - current.scale
        ) < 0.0001
      );
    }

    /**
     * Single frame scheduler.
     *
     * Layout reads happen before DOM writes.
     */
    function animate(timestamp: number) {
      frameId = null;

      if (
        disposed ||
        document.visibilityState === "hidden"
      ) {
        lastFrameTime = 0;
        return;
      }

      if (needsMeasure) {
        measure();
      }

      calculateTarget();

      if (
        reducedMotion.matches ||
        !visible
      ) {
        snapToTarget();
        lastFrameTime = 0;
        return;
      }

      const deltaTime = lastFrameTime
        ? Math.min(timestamp - lastFrameTime, 50)
        : FRAME_DURATION;

      lastFrameTime = timestamp;

      const interpolation =
        1 -
        Math.pow(
          1 - metrics.smoothing,
          deltaTime / FRAME_DURATION
        );

      current.y +=
        (target.y - current.y) *
        interpolation;

      current.rotation +=
        (target.rotation - current.rotation) *
        interpolation;

      current.scale +=
        (target.scale - current.scale) *
        interpolation;

      if (isSettled()) {
        snapToTarget();
        lastFrameTime = 0;
        return;
      }

      applyTransform();

      frameId = window.requestAnimationFrame(animate);
    }

    function scheduleFrame() {
      if (
        disposed ||
        frameId !== null ||
        document.visibilityState === "hidden"
      ) {
        return;
      }

      frameId = window.requestAnimationFrame(animate);
    }

    function handleScroll() {
      if (
        !visible ||
        reducedMotion.matches
      ) {
        return;
      }

      scheduleFrame();
    }

    function handleResize() {
      needsMeasure = true;
      scheduleFrame();
    }

    function handleMotionChange() {
      cancelFrame();

      needsMeasure = true;

      if (reducedMotion.matches) {
        measure();

        current = createTransform();
        target = createTransform();

        applyTransform();
        return;
      }

      scheduleFrame();
    }

    function handleVisibilityChange() {
      if (
        document.visibilityState === "hidden"
      ) {
        cancelFrame();
        return;
      }

      needsMeasure = true;
      scheduleFrame();
    }

    /**
     * Stop unnecessary animation outside
     * the hero viewport.
     */
    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              if (disposed || !entry) return;

              visible = entry.isIntersecting;

              if (!visible) {
                cancelFrame();
                calculateTarget();
                snapToTarget();
                return;
              }

              needsMeasure = true;
              scheduleFrame();
            },
            {
              rootMargin: "200px 0px",
              threshold: 0,
            }
          )
        : null;

    /**
     * Observe stable elements only.
     *
     * Observing the animated wrapper would
     * create unnecessary resize feedback.
     */
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleResize)
        : null;

    // Initialize without an entrance jump.
    measure();
    calculateTarget();
    snapToTarget();

    intersectionObserver?.observe(hero);
    resizeObserver?.observe(artwork);

    if (content) {
      resizeObserver?.observe(content);
    }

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

    // Cleanup for unmount and React Strict Mode.
    return () => {
      disposed = true;

      cancelFrame();

      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();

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

      artwork.style.removeProperty("transform");

      wrapper.style.removeProperty(
        "--hero-visible-artwork-height"
      );
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      data-hero-artwork-wrapper
      className="
        pointer-events-none
        relative isolate z-10

        mx-auto
        w-[var(--hero-fluid-artwork)]
        min-w-0 max-w-full min-h-0
        self-start

        aspect-[961/2048]
        h-[var(--hero-visible-artwork-height,auto)]

        select-none
        [overflow-anchor:none]

        lg:col-start-1
        lg:row-start-1
        lg:mx-0
        lg:mr-[var(--hero-artwork-right,0%)]
        lg:justify-self-end
      "
    >
      <div
        ref={artworkRef}
        data-hero-artwork
        className="
          absolute left-0 top-0
          w-full
          origin-top

          will-change-transform
          backface-hidden

          motion-reduce:transform-none!
          motion-reduce:will-change-auto
        "
      >
        <div className="quickcargo-hero-phone-entrance">
        <Image
          src="/images/landing/hero-phone.png"
          alt="Quick Cargo booking application displayed on a smartphone suspended from a cargo crane"
          width={ARTWORK_WIDTH}
          height={ARTWORK_HEIGHT}
          sizes={HERO_PHONE_SIZES}
          priority
          draggable={false}
          className="
            block h-auto w-full
            aspect-[961/2048]
            select-none
            object-contain object-top
          "
        />
        </div>
      </div>
      <style>{`
        @keyframes quickcargo-hero-phone-drop {
          0% { transform: translate3d(0, -110%, 0); }
          76% { transform: translate3d(0, 0, 0); }
          88% { transform: translate3d(0, -1.2%, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .quickcargo-hero-phone-entrance {
          width: 100%;
          animation: quickcargo-hero-phone-drop 1100ms cubic-bezier(0.22, 0.61, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .quickcargo-hero-phone-entrance { animation: none; }
        }
      `}</style>
    </div>
  );
}