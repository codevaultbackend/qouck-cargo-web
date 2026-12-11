"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

import Button from "@/components/ui/Button";
import PlatformMedia from "./PlatformMedia";

import { cn } from "@/lib/utils";

export interface PlatformCardData {
  id: string;
  label: string;
  title: string;
  description: string;
  action: string;
  href: string;
  poster: string;
  animation: string;
  artworkAlt: string;
  variant: "parcel" | "truck";
}

/* =========================================
   ARTWORK CONFIGURATION

   Mobile and tablet:
   Artwork remains in normal document flow.

   Desktop:
   Original Figma positioning preserved.
========================================== */

const artworkStyles = {
  parcel: {
    wrapper: cn(
      "relative mx-auto mt-auto",
      "aspect-[16/10]",
      "w-full min-w-0 max-w-full shrink-0",

      "max-w-[420px]",
      "sm:w-[85%]",
      "md:w-full",
      "lg:max-w-none",

      "xl:absolute xl:mx-0 xl:mt-0",
      "xl:aspect-auto xl:max-w-none",

      "xl:bottom-(--platform-parcel-bottom)",
      "xl:right-(--platform-parcel-right)",

      "xl:h-(--platform-parcel-height)",
      "xl:w-(--platform-parcel-width)",

      "origin-center",

      "xl:[transform:translate(var(--platform-parcel-x),var(--platform-parcel-y))_scale(var(--platform-parcel-scale))]"
    ),

    image: "object-contain object-center",

    sizes:
      "(max-width: 639px) 85vw, " +
      "(max-width: 767px) 420px, " +
      "(max-width: 1279px) 42vw, " +
      "(max-width: 2048px) 40vw, " +
      "820px",
  },

  truck: {
    wrapper: cn(
      "relative mx-auto mt-auto",
      "aspect-[16/10]",
      "w-full min-w-0 max-w-full shrink-0",

      "max-w-[460px]",
      "sm:w-[90%]",
      "md:w-full",
      "lg:max-w-none",

      "xl:absolute xl:mx-0 xl:mt-0",
      "xl:aspect-auto xl:max-w-none",

      "xl:bottom-(--platform-truck-bottom)",
      "xl:right-(--platform-truck-right)",

      "xl:h-(--platform-truck-height)",
      "xl:w-(--platform-truck-width)",

      "origin-center",

      "xl:[transform:translate(var(--platform-truck-x),var(--platform-truck-y))_scale(var(--platform-truck-scale))]"
    ),

    image: "object-contain object-center",

    sizes:
      "(max-width: 639px) 85vw, " +
      "(max-width: 767px) 460px, " +
      "(max-width: 1279px) 42vw, " +
      "(max-width: 2048px) 46vw, " +
      "940px",
  },
} as const;

/* =========================================
   PLATFORM CARD
========================================== */

export default function PlatformCard({
  item,
}: {
  item: PlatformCardData;
}) {
  const [isHovered, setIsHovered] = useState(false);

  const artwork = artworkStyles[item.variant];

  return (
    <article
      aria-labelledby={`${item.id}-title`}
      onPointerEnter={(event) => {
        if (
          event.pointerType === "mouse" &&
          window.matchMedia("(any-hover: hover)").matches
        ) {
          setIsHovered(true);
        }
      }}
      onPointerLeave={() => {
        setIsHovered(false);
      }}
      onPointerCancel={() => {
        setIsHovered(false);
      }}
      className={cn(
        "group/platform relative isolate",

        "flex h-full w-full min-w-0 flex-col",
        "overflow-hidden",

        "rounded-[var(--platform-card-radius)]",
        "border border-stroke bg-white",

        "p-5",
        "sm:p-6",
        "md:p-5",
        "lg:p-(--platform-card-padding)",

        "xl:block",
        "xl:aspect-(--platform-card-ratio)",
        "xl:min-h-(--platform-card-min-height)"
      )}
    >
      {/* =====================================
          CARD CONTENT
      ====================================== */}

      <div
        className={cn(
          "relative z-20",
          "w-full min-w-0 max-w-full",
          "pb-5",

          "sm:pb-6",
          "xl:pb-0"
        )}
      >
        {/* Category label */}

        <p
          className={cn(
            "w-fit max-w-full",

            "text-xs font-medium",
            "leading-[1.4]",
            "wrap-break-word",

            "text-(--platform-caption-color)",

            "lg:text-[length:var(--platform-label-size)]",
            "lg:leading-[1.2]"
          )}
        >
          {item.label}
        </p>

        {/* Card heading */}

        <h3
          id={`${item.id}-title`}
          className={cn(
            "mt-2 w-fit max-w-full",

            "font-sans font-semibold",
            "text-black",

            "text-[clamp(21px,5.5vw,26px)]",
            "leading-[1.2]",
            "tracking-normal",
            "wrap-break-word",

            "sm:text-[28px]",
            "md:text-[24px]",

            "lg:mt-3",
            "lg:text-[length:var(--platform-card-title)]"
          )}
        >
          {item.title}
        </h3>

        {/* Card description */}

        <p
          className={cn(
            "mt-3 w-full min-w-0",

            "max-w-[42ch]",

            "text-sm font-normal",
            "leading-[1.6]",
            "text-text-secondary",

            "wrap-break-word",

            "sm:text-[15px]",
            "md:text-sm",

            "lg:max-w-(--platform-description-max)",
            "lg:text-[length:var(--platform-body-size)]",
            "lg:leading-[1.45]",

            "xl:w-(--platform-description-width)"
          )}
        >
          {item.description}
        </p>

        {/* Card CTA */}

        <Button
          href={item.href}
          variant="light"
          className={cn(
            "relative z-30",

            "mt-4 w-fit max-w-full",
            "min-h-11 min-w-0",

            "justify-center gap-2",
            "px-4",

            "text-sm font-semibold",
            "leading-[1.25]",

            "text-(--platform-caption-color)",

            "transition-colors duration-200",
            "hover:border-caption hover:text-black",

            "focus-visible:outline-none",
            "focus-visible:ring-2",
            "focus-visible:ring-black",
            "focus-visible:ring-offset-2",

            "motion-reduce:transition-none",

            "lg:min-h-(--platform-button-height)",
            "lg:gap-(--platform-button-gap)",
            "lg:px-(--platform-button-padding)",
            "lg:text-[length:var(--platform-cta-size)]"
          )}
        >
          <span>{item.action}</span>

          <ChevronRight
            size={18}
            strokeWidth={1.8}
            aria-hidden="true"
            className="shrink-0"
          />
        </Button>
      </div>

      {/* =====================================
          INTERACTIVE ARTWORK

          Hover anywhere on the article
          to activate the GIF.

          Mobile touch interaction is handled
          independently by PlatformMedia.
      ====================================== */}

      <PlatformMedia
        poster={item.poster}
        animation={item.animation}
        alt={item.artworkAlt}
        sizes={artwork.sizes}
        active={isHovered}
        className={cn(
          "z-10",
          artwork.wrapper
        )}
        imageClassName={artwork.image}
      />
    </article>
  );
}