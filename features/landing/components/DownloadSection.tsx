import Image from "next/image";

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
   STORE URL VALIDATION

   Only valid HTTPS application listing URLs
   from official app stores are accepted.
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
      <path d="M17.05 12.54c.03 3.07 2.69 4.09 2.72 4.1-.02.07-.42 1.46-1.4 2.9-.85 1.25-1.73 2.49-3.12 2.52-1.36.02-1.8-.81-3.36-.81-1.56 0-2.05.79-3.34.83-1.34.05-2.36-1.35-3.22-2.59C3.57 16.95 2.23 12.3 4.04 9.16c.9-1.56 2.5-2.55 4.23-2.58 1.32-.03 2.57.89 3.38.89.81 0 2.33-1.1 3.93-.94.67.03 2.55.27 3.76 2.04-.1.06-2.32 1.35-2.29 3.97ZM14.53 4.84c.72-.87 1.21-2.08 1.08-3.28-1.04.04-2.29.69-3.04 1.56-.67.77-1.25 2-1.09 3.17 1.16.09 2.34-.59 3.05-1.45Z" />
    </svg>
  );
}

/* =========================================================
   REUSABLE STORE BADGE

   - Responsive typography
   - Accessible download links
   - Safe unavailable state
   - No horizontal overflow
   - No client-side JavaScript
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
          2xl:size-8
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
            "2xl:text-xs",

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
            2xl:text-[20px]
          "
        >
          {name}
        </span>
      </span>
    </>
  );

  /* =========================================
     UNAVAILABLE STORE

     Render a non-interactive badge instead
     of a broken or fake download link.
  ========================================== */

  if (!storeUrl) {
    return (
      <span className={badgeClasses}>
        {content}
      </span>
    );
  }

  /* =========================================
     AVAILABLE STORE
  ========================================== */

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
   DOWNLOAD SECTION

   Mobile:
   Full-width stacked layout.

   Tablet:
   Balanced content and artwork spacing.

   Desktop:
   Original Figma two-column panel.

   Server component:
   No hydration or animation dependencies.
========================================================= */

export default function DownloadSection() {
  const androidUrl =
    process.env.NEXT_PUBLIC_PLAY_STORE_URL;

  const iosUrl =
    process.env.NEXT_PUBLIC_APP_STORE_URL;

  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="
        section-spacing

        relative
        w-full
        min-w-0

        bg-white
        font-sans

        scroll-mt-[calc(var(--navbar-height,80px)_+_24px)]
      "
    >
      <Container className="min-w-0">
        {/* =========================================
            MAIN DOWNLOAD PANEL
        ========================================== */}

        <div
          className={cn(
            /* Base layout */

            "relative isolate",
            "mx-auto",
            "grid w-full min-w-0",

            "grid-cols-[minmax(0,1fr)]",
            "items-center",

            /* Panel appearance */

            "overflow-hidden",
            "rounded-panel",
            "bg-black text-white",

            /* Extra-small mobile */

            "max-sm:rounded-[24px]",
            "gap-6",
            "p-4",

            /* Standard mobile */

            "min-[360px]:p-5",

            /* Large mobile */

            "sm:gap-8",
            "sm:p-7",

            /* Tablet */

            "md:gap-9",
            "md:p-8",

            /* Compact desktop */

            "lg:w-[90%]",

            "lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)]",

            "lg:gap-[clamp(24px,3vw,40px)]",
            "lg:p-[clamp(24px,3vw,40px)]",

            /* Original Figma desktop proportions */

            "xl:w-[86%]",

            "xl:gap-[clamp(32px,3.5vw,56px)]",

            "xl:p-[clamp(32px,3vw,48px)]",

            "2xl:w-[83%]"
          )}
        >
          {/* =========================================
              DOWNLOAD CONTENT

              Container queries ensure that store
              badges respond to actual available
              content width, not viewport width.
          ========================================== */}

          <div
            className={cn(
              "relative z-10",
              "@container",

              "flex w-full min-w-0",
              "flex-col",

              "items-start",
              "justify-center",

              "self-center"
            )}
          >
            {/* =====================================
                SECTION HEADING
            ====================================== */}

            <h2
              id="download-heading"
              className={cn(
                "m-0",
                "w-full min-w-0",

                "font-sans font-semibold",

                "leading-[1.15]",
                "tracking-normal",

                "text-white",

                "wrap-break-word",
                "text-balance",

                /* Mobile typography */

                "text-[clamp(28px,7.5vw,36px)]",

                /* Large mobile */

                "sm:text-[40px]",

                /* Tablet */

                "md:text-[clamp(40px,5vw,48px)]",

                /* Compact desktop */

                "lg:text-[clamp(30px,3.1vw,44px)]",

                /* Original desktop typography */

                "xl:text-[length:var(--platform-heading-size,48px)]",

                "xl:leading-[1.1]"
              )}
            >
              <span className="block">
                Ready to Move
              </span>

              <span className="block">
                Cargo Smarter?
              </span>
            </h2>

            {/* =====================================
                SECTION DESCRIPTION
            ====================================== */}

            <p
              className={cn(
                "mb-0",
                "mt-4",

                "w-full min-w-0",
                "max-w-[520px]",

                "font-sans font-normal",

                "text-white",
                "wrap-break-word",

                /* Mobile */

                "text-sm",
                "leading-[1.6]",

                /* Large mobile */

                "sm:mt-5",
                "sm:text-[15px]",

                /* Tablet */

                "md:text-base",

                /* Compact desktop */

                "lg:mt-5",
                "lg:leading-[1.5]",

                /* Original desktop spacing */

                "xl:mt-[clamp(16px,2vw,32px)]",

                "xl:text-[length:var(--text-body,16px)]",

                "xl:leading-[1.45]"
              )}
            >
              Whether you&apos;re shipping goods
              or putting your truck to work,
              get started with one platform
              built for every cargo journey.
            </p>

            {/* =====================================
                STORE DOWNLOAD BUTTONS

                One column when available content
                width is less than 320px.

                Two columns only when both badges
                have enough available space.
            ====================================== */}

            <div
              role="group"
              aria-label="Download Quick Cargo"
              className={cn(
                "mt-6",

                "grid",
                "w-full min-w-0",

                "grid-cols-[minmax(0,1fr)]",

                "items-stretch",

                "gap-3",

                /* Container-based breakpoint */

                "@min-[320px]:grid-cols-[repeat(2,minmax(0,1fr))]",

                /* Tablet spacing */

                "sm:mt-7",

                "max-lg:max-w-[440px]",

                /* Desktop spacing */

                "lg:mt-8",

                "xl:mt-[clamp(24px,3vw,48px)]",

                "xl:gap-4",

                "2xl:gap-5"
              )}
            >
              <StoreBadge
                platform="android"
                url={androidUrl}
              />

              <StoreBadge
                platform="ios"
                url={iosUrl}
              />
            </div>
          </div>

          {/* =========================================
              DOWNLOAD ARTWORK

              Mobile and tablet:
              Preserve the complete artwork.

              Desktop:
              Retain the original Figma image crop.

              Reserved aspect ratio prevents
              layout shifts during image loading.
          ========================================== */}

          <div
            className={cn(
              "relative isolate",

              "w-full min-w-0",

              "overflow-hidden",
              "rounded-card",

              "bg-off-white",

              /* Mobile */

              "aspect-[5/4]",
              "max-sm:rounded-[16px]",

              /* Large mobile */

              "sm:aspect-[16/10]",

              /* Tablet */

              "md:aspect-[16/10]",

              /* Original desktop artwork ratio */

              "lg:aspect-[5/4]",

              "lg:self-center"
            )}
          >
            <Image
              src="/images/landing/Container.png"
              alt="Quick Cargo delivery truck carrying a large parcel"
              fill
              loading="lazy"
              draggable={false}
              sizes="
                (max-width: 639px) 85vw,
                (max-width: 1023px) 85vw,
                (max-width: 1279px) 44vw,
                (max-width: 1535px) 42vw,
                (max-width: 2048px) 40vw,
                820px
              "
              className={cn(
                "pointer-events-none",
                "select-none",

                /* Preserve mobile artwork */

                "object-contain",
                "object-center",

                /* Original desktop crop */

                "lg:object-cover"
              )}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}