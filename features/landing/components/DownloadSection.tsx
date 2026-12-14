"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/* =========================================================
   TYPES
========================================================= */

type StorePlatform = "android" | "ios";

interface StoreBadgeProps {
  platform: StorePlatform;
  url?: string;
}

/* =========================================================
   ARTWORK CONFIGURATION
========================================================= */

const DOWNLOAD_ARTWORK = {
  poster: "/images/landing/Container.webp",
  animation: "/images/landing/Container.gif",

  alt: "Quick Cargo delivery truck carrying a large parcel",

  sizes: "(min-width: 1600px) 650px, (min-width: 1024px) 48vw, (min-width: 640px) 85vw, 90vw",
};

/* =========================================================
   STORE URL VALIDATION
========================================================= */

function getStoreUrl(
  value: string | undefined,
  platform: StorePlatform
): string | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  try {
    const url = new URL(value.trim());

    const allowedHostname =
      platform === "android"
        ? "play.google.com"
        : "apps.apple.com";

    if (
      url.protocol !== "https:" ||
      url.hostname !== allowedHostname ||
      url.username ||
      url.password ||
      url.port
    ) {
      return undefined;
    }

    if (platform === "android") {
      const packageId = url.searchParams.get("id");

      if (
        url.pathname !== "/store/apps/details" ||
        !packageId ||
        !/^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+$/.test(
          packageId
        )
      ) {
        return undefined;
      }
    }

    if (platform === "ios") {
      if (
        !/^\/(?:[a-z]{2}\/)?app\/(?:[^/]+\/)?id\d+\/?$/i.test(
          url.pathname
        )
      ) {
        return undefined;
      }
    }

    return url.href;
  } catch {
    return undefined;
  }
}

/* =========================================================
   GOOGLE PLAY ICON
========================================================= */

function GooglePlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="block size-full"
    >
      <path d="M3 2.5v19l10.2-9.5L3 2.5Z" />

      <path d="m4.6 1.7 12.6 7.2-3 2.2L4.6 1.7Z" />

      <path d="m4.6 22.3 12.6-7.2-3-2.2-9.6 9.4Z" />

      <path d="m18.2 9.5 3.1 1.8a.8.8 0 0 1 0 1.4l-3.1 1.8-2.8-2.5 2.8-2.5Z" />
    </svg>
  );
}

/* =========================================================
   APPLE ICON
========================================================= */

function AppleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="block size-full"
    >
      <path d="M17.05 12.54c.03 3.07 2.69 4.09 2.72 4.1-.02.07-.42 1.46-1.4 2.9-.85 1.25-1.73 2.49-3.12 2.52-1.36.02-1.8-.81-3.36-.81-1.56 0-2.05.79-3.34.83-1.34.05-2.36-1.35-3.22-2.59C3.57 16.95 2.23 12.3 4.04 9.16c.9-1.56 2.5-2.55 4.23-2.58 1.32-.03 2.57.89 3.38.89.81 0 2.33-1.1 3.93-.94.67.03 2.55.27 3.76 2.04-.1.06-2.32 1.35-2.29 3.97ZM14.53 4.84c.72-.87 1.21-2.08 1.08-3.28-1.04.04-2.29.69-3.04 1.56-.67.77-1.25 2.02-1.09 3.17 1.16.09 2.34-.59 3.05-1.45Z" />
    </svg>
  );
}

/* =========================================================
   REUSABLE STORE BADGE
========================================================= */

function StoreBadge({
  platform,
  url,
}: StoreBadgeProps) {
  const isAndroid = platform === "android";

  const name = isAndroid
    ? "Google Play"
    : "App Store";

  const storeUrl = getStoreUrl(url, platform);

  const caption = storeUrl
    ? isAndroid
      ? "GET IT ON"
      : "DOWNLOAD ON THE"
    : "COMING SOON";

  const badgeClasses = cn(
    /* Base layout */

    "inline-flex",
    "w-full min-w-0",
    "min-h-12",
    "items-center justify-center",
    "gap-2",

    /* Appearance */

    "rounded-[12px]",
    "border",
    "bg-black",
    "text-left text-white",

    /* Mobile spacing */

    "px-3 py-2.5",

    /* Tablet */

    "sm:min-h-14",
    "sm:gap-2.5",

    /* Desktop */

    "xl:min-h-[64px]",
    "xl:py-3",
    "2xl:min-h-[72px]",

    /* Animation */

    "transition-[background-color,border-color,transform]",
    "duration-200 ease-out",

    "motion-reduce:transition-none",
    "motion-reduce:transform-none!",

    /* Available / unavailable state */

    storeUrl
      ? cn(
          "cursor-pointer touch-manipulation",
          "border-white/80",

          "hover:border-white",
          "hover:bg-white/10",

          "active:scale-[0.98]",

          "focus-visible:outline-2",
          "focus-visible:-outline-offset-4",
          "focus-visible:outline-white"
        )
      : cn(
          "cursor-default",
          "border-white/40"
        )
  );

  const content = (
    <>
      {/* Store icon */}

      <span
        aria-hidden="true"
        className="
          flex
          size-6
          shrink-0
          items-center
          justify-center

          sm:size-7
          @min-[460px]/content:size-8
        "
      >
        {isAndroid ? (
          <GooglePlayIcon />
        ) : (
          <AppleIcon />
        )}
      </span>

      {/* Store typography */}

      <span
        className="
          flex
          min-w-0
          flex-col
          items-start
          gap-0.5
          font-sans
        "
      >
        <span
          className={cn(
            "max-w-full",
            "whitespace-normal",
            "wrap-break-word",

            "text-[10px]",
            "font-normal",
            "leading-[1.2]",
            "tracking-wide",

            "sm:text-[11px]",
            "@min-[460px]/content:text-xs",

            storeUrl
              ? "text-white"
              : "text-white/70"
          )}
        >
          {caption}
        </span>

        <span
          className="
            max-w-full
            whitespace-normal
            wrap-break-word

            text-[15px]
            font-semibold
            leading-[1.2]
            tracking-normal
            text-white

            sm:text-base
            @min-[460px]/content:text-[20px]
          "
        >
          {name}
        </span>
      </span>
    </>
  );

  /* Unavailable store */

  if (!storeUrl) {
    return (
      <span className={badgeClasses}>
        {content}
      </span>
    );
  }

  /* Available store */

  return (
    <a
      href={storeUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Download Quick Cargo from ${name} (opens in a new tab)`}
      className={badgeClasses}
    >
      {content}
    </a>
  );
}

/* =========================================================
   DOWNLOAD ARTWORK — shared geometry, safe hover playback
========================================================= */

function DownloadArtwork() {
  const [canAnimate, setCanAnimate] = useState(false);
  const [session, setSession] = useState(0);
  const [ready, setReady] = useState(false);
  const generation = useRef(0);
  const active = useRef(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const sync = () => {
      setCanAnimate(media.matches);
      if (!media.matches) {
        active.current = false;
        generation.current += 1;
        setReady(false);
        setSession(0);
      }
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  function start() {
    if (!canAnimate || active.current) return;
    active.current = true;
    setReady(false);
    setSession(++generation.current);
  }

  function stop() {
    active.current = false;
    generation.current += 1;
    setReady(false);
    setSession(0);
  }

  const showAnimation = canAnimate && session !== 0 && ready;

  return (
    <div
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" || event.pointerType === "pen") start();
      }}
      onPointerLeave={stop}
      onPointerCancel={stop}
      className={cn(
        "relative isolate w-full min-w-0 overflow-hidden",
        "rounded-card bg-[#f3f6f6]",
        "aspect-[5/4] max-sm:rounded-[16px]",
        "self-center"
      )}
    >
      <Image
        src={DOWNLOAD_ARTWORK.poster}
        alt={DOWNLOAD_ARTWORK.alt}
        fill
        loading="lazy"
        draggable={false}
        sizes={DOWNLOAD_ARTWORK.sizes}
        className={cn(
          "pointer-events-none select-none object-contain object-center",
          showAnimation ? "opacity-0" : "opacity-100"
        )}
      />

      {canAnimate && session !== 0 && (
        <div
          key={session}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-10 overflow-hidden",
            "bg-[#efefef] motion-reduce:hidden",
            showAnimation ? "visible" : "invisible"
          )}
        >
          <Image
            src={`${DOWNLOAD_ARTWORK.animation}?replay=${session}`}
            alt=""
            fill
            unoptimized
            loading="eager"
            draggable={false}
            sizes={DOWNLOAD_ARTWORK.sizes}
            // Wider GIF: crop excess right-side canvas, not the truck front.
            // Calibrate against original assets if their framing changes.
            className="pointer-events-none select-none object-cover object-left"
            onLoad={() => {
              if (generation.current === session && active.current) {
                setReady(true);
              }
            }}
            onError={() => {
              if (generation.current === session) stop();
            }}
          />
        </div>
      )}
    </div>
  );
}

/* =========================================================
   DOWNLOAD SECTION
========================================================= */

export default function DownloadSection() {
  const androidUrl = process.env.NEXT_PUBLIC_PLAY_STORE_URL;
  const iosUrl = process.env.NEXT_PUBLIC_APP_STORE_URL;

  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="section-spacing relative w-full min-w-0 bg-white font-sans scroll-mt-[calc(var(--navbar-height,80px)_+_24px)]"
    >
      <Container className="min-w-0">
        <div className="@container/download mx-auto w-full min-w-0 max-w-[1344px]">
          <div className={cn(
            "grid min-w-0 grid-cols-[minmax(0,1fr)] items-center",
            "rounded-panel bg-black text-white overflow-hidden",
            "max-sm:rounded-[24px]",
            "gap-6 p-4 min-[360px]:p-5 sm:gap-8 sm:p-8",
            "@min-[850px]/download:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)]",
            "@min-[850px]/download:gap-[clamp(24px,3.5cqw,56px)]",
            "@min-[850px]/download:p-[clamp(28px,4.3cqw,58px)]"
          )}>
            <div className="@container/content flex w-full min-w-0 flex-col items-start justify-center">
              <h2 id="download-heading" className={cn(
                "m-0 w-full min-w-0 font-sans font-semibold text-white",
                "leading-[1.12] tracking-normal wrap-break-word",
                "text-[clamp(28px,8cqw,48px)]",
                "@min-[850px]/download:text-[clamp(30px,11cqw,var(--platform-heading-size,48px))]"
              )}>
                <span className="block">Ready to Move</span>
                <span className="block">Cargo Smarter?</span>
              </h2>
              <p className={cn(
                "mb-0 mt-4 w-full min-w-0 max-w-[520px]",
                "font-sans font-normal text-white wrap-break-word",
                "text-sm leading-[1.6] sm:mt-5 sm:text-base",
                "@min-[850px]/download:mt-[clamp(20px,2.5cqw,36px)]",
                "@min-[850px]/download:text-[length:var(--text-body,16px)]"
              )}>
                Whether you&apos;re shipping goods or putting your truck to work,
                get started with one platform built for every cargo journey.
              </p>
              <div role="group" aria-label="Download Quick Cargo" className={cn(
                "mt-6 grid w-full min-w-0 max-w-[520px] items-stretch gap-3",
                "grid-cols-[minmax(0,1fr)]",
                "@min-[340px]/content:grid-cols-[repeat(2,minmax(0,1fr))]",
                "sm:mt-8 @min-[850px]/download:mt-[clamp(28px,4cqw,58px)]",
                "@min-[460px]/content:gap-5"
              )}>
                <StoreBadge platform="android" url={androidUrl} />
                <StoreBadge platform="ios" url={iosUrl} />
              </div>
            </div>
            <DownloadArtwork />
          </div>
        </div>
      </Container>
    </section>
  );
}
