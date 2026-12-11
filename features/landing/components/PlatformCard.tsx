"use client";

import { useEffect, useRef, useState } from "react";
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

const artworkStyles = {
  parcel: {
    wrapper: cn(
      "relative mx-auto mt-auto",
      "aspect-[16/10]",
      "w-full min-w-0 shrink-0",
      "max-w-[420px]",

      "sm:w-[85%]",
      "md:w-full",
      "lg:max-w-none",

      "xl:absolute xl:mx-0 xl:mt-0",
      "xl:aspect-auto",

      "xl:bottom-(--platform-parcel-bottom)",
      "xl:right-(--platform-parcel-right)",

      "xl:h-(--platform-parcel-height)",
      "xl:w-(--platform-parcel-width)",

      "origin-center",

      "xl:[transform:translate(var(--platform-parcel-x),var(--platform-parcel-y))_scale(var(--platform-parcel-scale))]"
    ),

    image: "object-contain object-center",

    sizes: [
      "(max-width: 639px) 85vw",
      "(max-width: 767px) 420px",
      "(max-width: 1279px) 42vw",
      "(max-width: 2048px) 40vw",
      "820px",
    ].join(", "),
  },

  truck: {
    wrapper: cn(
      "relative mx-auto mt-auto",
      "aspect-[16/10]",
      "w-full min-w-0 shrink-0",
      "max-w-[460px]",

      "sm:w-[90%]",
      "md:w-full",
      "lg:max-w-none",

      "xl:absolute xl:mx-0 xl:mt-0",
      "xl:aspect-auto",

      "xl:bottom-(--platform-truck-bottom)",
      "xl:right-(--platform-truck-right)",

      "xl:h-(--platform-truck-height)",
      "xl:w-(--platform-truck-width)",

      "origin-center",

      "xl:[transform:translate(var(--platform-truck-x),var(--platform-truck-y))_scale(var(--platform-truck-scale))]"
    ),

    image: "object-contain object-center",

    sizes: [
      "(max-width: 639px) 85vw",
      "(max-width: 767px) 460px",
      "(max-width: 1279px) 42vw",
      "(max-width: 2048px) 46vw",
      "940px",
    ].join(", "),
  },
} as const;

export default function PlatformCard({
  item,
}: {
  item: PlatformCardData;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPointerInside, setIsPointerInside] = useState(false);

  const [playbackOverride, setPlaybackOverride] =
    useState<boolean | null>(null);

  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearHoverTimer = () => {
    if (hoverTimer.current !== null) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };

  useEffect(() => () => {
    if (hoverTimer.current !== null) clearTimeout(hoverTimer.current);
  }, []);

  const artwork = artworkStyles[item.variant];

  const isPlaying = playbackOverride ?? isHovered;

  return (
    <article
      aria-labelledby={`${item.id}-title`}
      onPointerEnter={(event) => {
        if (
          event.pointerType === "mouse" &&
          window.matchMedia("(any-hover: hover)").matches
        ) {
          setIsPointerInside(true);
          setPlaybackOverride(null);
          clearHoverTimer();
          hoverTimer.current = setTimeout(() => {
            hoverTimer.current = null;
            setIsHovered(true);
          }, 100);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") {
          setIsPointerInside(false);
          clearHoverTimer();
          setIsHovered(false);
          setPlaybackOverride(null);
        }
      }}
      onPointerCancel={() => {
        setIsPointerInside(false);
        clearHoverTimer();
        setIsHovered(false);
        setPlaybackOverride(null);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setPlaybackOverride(false);
        }
      }}
      className={cn(
        "group/platform relative isolate",

        "flex h-full w-full min-w-0 flex-col",
        "overflow-hidden",

        "rounded-[var(--platform-card-radius)]",
        "border-[1px] border-[#ECECEC] bg-white",

        "p-5 sm:p-6 md:p-5",
        "lg:p-(--platform-card-padding)",

        "xl:block",
        "xl:aspect-(--platform-card-ratio)",
        "xl:min-h-(--platform-card-min-height)",

        // Smooth card hover feedback.
        "transition-[box-shadow,border-color]",
        "duration-250",
        "ease-[cubic-bezier(0.22,1,0.36,1)]",

        "hover:border-black/15",
        "hover:shadow-[0_8px_24px_rgba(0,0,0,0.07)]",


        "focus-within:border-black/20",
        "focus-within:shadow-[0_8px_24px_rgba(0,0,0,0.06)]",

        "motion-reduce:transition-none"
      )}
    >
      {/* Card content */}
      <div
        className={cn(
          "relative z-20",
          "w-full min-w-0 max-w-full",
          "pb-5 sm:pb-6 xl:pb-0",

          // Allow desktop artwork interaction
          // through the empty content area.
          "xl:pointer-events-none"
        )}
      >
        {/* Category */}
        <p
          className={cn(
            "pointer-events-auto m-0 w-fit max-w-full",
            "font-outfit font-normal",
            "text-xs leading-[1.4]",
            "text-(--platform-caption-color)",
            "wrap-break-word",

            "lg:text-[length:var(--platform-label-size)]",
            "lg:leading-[1.2]"
          )}
        >
          {item.label}
        </p>

        {/* Heading */}
        <h3
          id={`${item.id}-title`}
          className={cn(
            "pointer-events-auto mt-2 mb-0 w-fit max-w-full",

            "font-urbanist font-semibold",
            "text-black",

            "text-h3",
            "leading-[1.2]",
            "tracking-[-0.015em]",
            "wrap-break-word",

            "md:text-[24px]",

            "lg:mt-3",
            "lg:text-[length:var(--platform-card-title)]"
          )}
        >
          {item.title}
        </h3>

        {/* Description */}
        <p
          className={cn(
            "pointer-events-auto mt-3 mb-0 w-full min-w-0",
            "max-w-[42ch]",

            "font-urbanist font-normal",
            "text-sm leading-[1.6]",
            "text-text-secondary",

            "wrap-break-word",

            "sm:text-[15px]",

            "lg:max-w-(--platform-description-max)",
            "lg:text-[length:var(--platform-body-size)]",
            "lg:leading-[1.45]",

            "xl:w-(--platform-description-width)"
          )}
        >
          {item.description}
        </p>

        {/* CTA: style the rendered link independently of Button variants. */}
        <div
          className={cn(
            "contents",
            "[&_a]:pointer-events-auto [&_button]:pointer-events-auto",
            "[&_a:focus-visible]:border-[#087a06]!",
            "[&_a:focus-visible]:text-[#087a06]!",
            "[&_button:focus-visible]:border-[#087a06]!",
            "[&_button:focus-visible]:text-[#087a06]!",
            isPointerInside && [
              "[&_a]:border-[#087a06]! [&_a]:text-[#087a06]!",
              "[&_button]:border-[#087a06]! [&_button]:text-[#087a06]!",
              "[&_svg]:text-[#087a06]!",
              "motion-safe:[&_svg]:translate-x-[3px]",
            ]
          )}
        >
          <Button
            href={item.href}
            variant="light"
            className={cn(
              "pointer-events-auto",
              "relative z-30",

              "mt-4 w-fit max-w-full",
              "min-h-11 min-w-0",

              "justify-center gap-2 px-4",

              "font-outfit font-medium",
              "text-sm leading-[1.25]",

              "text-(--platform-caption-color)",

              // Smooth transition
              "transition-[color,border-color,background-color]",
              "duration-250",
              "ease-[cubic-bezier(0.22,1,0.36,1)]",

              // Direct button hover
              "hover:border-[#087a06]",
              "hover:text-[#087a06]",


              // Keyboard accessibility
              "focus-visible:border-[#087a06]",
              "focus-visible:text-[#087a06]",
              "focus-visible:outline-none",
              "focus-visible:ring-2",
              "focus-visible:ring-black",
              "focus-visible:ring-offset-2",

              "motion-reduce:transition-none",

              // Desktop design tokens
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
              className="
        shrink-0
        transition-[translate,transform,color]
        duration-250
        ease-[cubic-bezier(0.22,1,0.36,1)]


        motion-reduce:transition-none
      "
            />
          </Button>
        </div>
      </div>

      {/* Interactive artwork */}
      <PlatformMedia
        poster={item.poster}
        animation={item.animation}
        alt={item.artworkAlt}
        sizes={artwork.sizes}
        active={isPlaying}
        onToggle={() => {
          clearHoverTimer();
          setPlaybackOverride(!isPlaying);
        }}
        className={cn("z-10", artwork.wrapper)}
        imageClassName={artwork.image}
      />
    </article>
  );
}
