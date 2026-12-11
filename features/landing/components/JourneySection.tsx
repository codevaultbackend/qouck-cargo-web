import Image from "next/image";

import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

import { journeys } from "../data/landing.data";

/* =========================================================
   FIGMA CONTENT
========================================================= */

const journeyContent = [
  {
    id: "find-truck",

    title: [
      "Find the right truck",
      "For your cargo",
    ],

    description:
      "Enter your pickup and drop locations to discover trucks travelling along your route, including exact and partial matches.",
  },
  {
    id: "make-journey",

    title: [
      "Make your",
      "Journey count.",
    ],

    description:
      "Already heading somewhere? List your planned journey, whether your truck is loaded or empty, and accept suitable cargo bookings along the way.",
  },
  {
    id: "manage-fleet",

    title: [
      "Keep your fleet",
      "Moving.",
    ],

    description:
      "Manage your trucks and drivers, create journeys, and assign deliveries from one place.",
  },
] as const;

/* =========================================================
   CARD POSITION CONFIGURATION

   Mobile / Tablet:
   Full-width cards.

   Desktop:
   Original Figma staircase alignment.
========================================================= */

const cardPositions = [
  {
    alignment: "lg:self-start",
    stacking: "z-10",
    offset: "[--stack-index:0]",
  },
  {
    alignment: "lg:self-center",
    stacking: "z-20",
    offset: "[--stack-index:1]",
  },
  {
    alignment: "lg:self-end",
    stacking: "z-30",
    offset: "[--stack-index:2]",
  },
] as const;

/* =========================================================
   STICKY STACK CONFIGURATION

   Sticky stacking is enabled only when:

   - Desktop viewport is available.
   - Viewport height is sufficient.
   - Reduced motion is not requested.

   Mobile and tablet remain in normal flow.
========================================================= */

const stickyCardStyles = cn(
  "[@media(min-width:1024px)_and_(min-height:650px)_and_(prefers-reduced-motion:no-preference)]:sticky",

  "[@media(min-width:1024px)_and_(min-height:650px)_and_(prefers-reduced-motion:no-preference)]:top-[calc(var(--navbar-height,80px)_+_24px_+_var(--stack-index,0)*var(--stack-offset,16px))]",

  "[@media(min-width:1024px)_and_(min-height:650px)_and_(prefers-reduced-motion:no-preference)]:max-w-[calc((100svh_-_var(--navbar-height,80px)_-_72px_-_2*var(--stack-offset,16px))*1.85)]",

  "motion-reduce:relative",
  "motion-reduce:top-auto",

  "print:static!",
  "print:w-full!",
  "print:max-w-none!",
  "print:break-inside-avoid"
);

/* =========================================================
   TYPES
========================================================= */

type JourneyItem = {
  title: string;
  description: string;
  image: string;
};

interface JourneyCardProps {
  item: JourneyItem;
  index: number;
}

/* =========================================================
   JOURNEY CARD
========================================================= */

function JourneyCard({
  item,
  index,
}: JourneyCardProps) {
  const content = journeyContent[index];

  const position =
    cardPositions[index % cardPositions.length];

  const id =
    content?.id ?? `journey-${index}`;

  const title =
    content?.title ?? [item.title];

  const description =
    content?.description ?? item.description;

  return (
    <article
      aria-labelledby={`${id}-title`}
      className={cn(
        /* Base layout */

        "relative",
        "w-full min-w-0 shrink-0",

        /* Mobile and tablet */

        "max-w-full",

        /* Original desktop proportions */

        "lg:w-[76%]",
        "xl:w-[66%]",

        /* Staircase positioning */

        position.alignment,
        position.stacking,
        position.offset,

        /* Desktop sticky behavior */

        stickyCardStyles
      )}
    >
      {/* =========================================
          CARD SURFACE
      ========================================== */}

      <div
        className={cn(
          "relative isolate",
          "w-full min-w-0",

          "overflow-hidden",

          "rounded-card",
          "border border-stroke",
          "bg-off-white",

          /* Mobile */

          "flex flex-col",

          /* Large mobile / tablet */

          "sm:grid",
          "sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]",
          "sm:items-stretch",

          "sm:min-h-[280px]",
          "md:min-h-[320px]",

          /* Original desktop layout */

          "lg:block",
          "lg:min-h-[280px]",
          "lg:aspect-[1.95/1]",

          "xl:min-h-[300px]",
          "xl:aspect-[2.12/1]",

          /* Print layout */

          "print:aspect-auto!",
          "print:min-h-0!"
        )}
      >
        {/* =========================================
            CARD CONTENT
        ========================================== */}

        <div
          className={cn(
            "relative z-10",
            "w-full min-w-0",

            /* Mobile spacing */

            "p-4 pb-3",
            "min-[360px]:p-5",
            "min-[360px]:pb-4",

            /* Large mobile / tablet */

            "sm:p-6",
            "sm:pr-2",

            "md:p-7",
            "md:pr-3",

            /* Desktop */

            "lg:w-[54%]",
            "lg:p-[var(--card-padding,24px)]",
            "lg:pr-0",

            "xl:w-[52%]",
            "xl:p-[clamp(24px,2.17vw,44px)]",
            "xl:pr-0"
          )}
        >
          {/* Card heading */}

          <h3
            id={`${id}-title`}
            className={cn(
              "m-0 max-w-full",

              "font-sans font-semibold",
              "leading-[1.2]",
              "tracking-normal",
              "text-black",

              "wrap-break-word",

              /* Mobile typography */

              "text-[clamp(22px,6vw,26px)]",

              /* Large mobile / tablet */

              "sm:text-[26px]",
              "md:text-[30px]",

              /* Original desktop typography */

              "lg:text-[28px]",
              "xl:text-[clamp(28px,2.12vw,40px)]"
            )}
          >
            {title.map((line, lineIndex) => (
              <span
                key={`${id}-line-${lineIndex}`}
                className="block"
              >
                {line}
              </span>
            ))}
          </h3>

          {/* Card description */}

          <p
            className={cn(
              "mb-0 mt-3",
              "w-full min-w-0",

              "max-w-[46ch]",

              "font-sans font-normal",
              "text-text-secondary",
              "wrap-break-word",

              /* Mobile */

              "text-sm",
              "leading-[1.6]",

              /* Large mobile / tablet */

              "sm:text-[15px]",
              "md:text-base",

              /* Desktop design tokens */

              "lg:max-w-none",
              "lg:text-body",
              "lg:leading-[1.45]",

              "xl:text-[length:var(--platform-body-size,16px)]",
              "xl:mt-[clamp(12px,1.2vw,24px)]"
            )}
          >
            {description}
          </p>
        </div>

        {/* =========================================
            PHONE ARTWORK

            Mobile:
            Centered below content.

            Tablet:
            Independent grid column.

            Desktop:
            Original Figma bottom-cropped artwork.
        ========================================== */}

        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none",
            "select-none",

            "relative",
            "mx-auto mt-auto",
            "min-w-0 shrink-0",
            "overflow-hidden",

            /* Mobile artwork */

            "h-[clamp(190px,62vw,300px)]",
            "w-[72%]",
            "max-w-[300px]",

            /* Large mobile */

            "sm:mx-0",
            "sm:mt-0",
            "sm:h-full",
            "sm:min-h-[280px]",
            "sm:w-full",
            "sm:max-w-none",

            /* Tablet */

            "md:min-h-[320px]",

            /* Desktop positioning */

            "lg:absolute",
            "lg:mx-0 lg:mt-0",

            "lg:top-[8%]",
            "lg:right-[4%]",

            "lg:h-[150%]",
            "lg:min-h-0",
            "lg:w-[39%]",

            /* Original Figma desktop width */

            "xl:w-[41%]",

            /* Print */

            "print:relative!",
            "print:top-auto!",
            "print:right-auto!",
            "print:h-[240px]!"
          )}
        >
          {/* =====================================
              IMAGE FRAME

              Mobile/tablet crop remains controlled.
              Desktop artwork positioning is preserved.
          ====================================== */}

          <div
            className={cn(
              "absolute inset-x-0 top-0",

              /* Slight intentional bottom crop */

              "h-[125%]",

              /* Tablet */

              "sm:inset-x-[8%]",
              "sm:top-[7%]",
              "sm:h-[130%]",

              /* Desktop original dimensions */

              "lg:inset-0",
              "lg:h-full"
            )}
          >
            <Image
              src={item.image}
              alt=""
              fill
              loading="lazy"
              draggable={false}
              sizes="
                (max-width: 639px) 72vw,
                (max-width: 1023px) 40vw,
                (max-width: 1279px) 30vw,
                (max-width: 2048px) 28vw,
                560px
              "
              className={cn(
                "pointer-events-none",
                "select-none",

                "object-contain",
                "object-top"
              )}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   JOURNEY SECTION
========================================================= */

export default function JourneySection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="journey-heading"
      className={cn(
        "section-spacing",

        "relative",
        "w-full min-w-0",

        "overflow-visible",
        "bg-white font-sans",

        /* Anchor navigation clearance */

        "scroll-mt-[calc(var(--navbar-height,80px)_+_24px)]",

        /* Local sticky stacking tokens */

        "[--stack-offset:16px]",
        "xl:[--stack-offset:20px]",
        "2xl:[--stack-offset:24px]"
      )}
    >
      <Container
        variant="hero"
        className="min-w-0 overflow-visible"
      >
        {/* =========================================
            SECTION HEADER
        ========================================== */}

        <header
          className={cn(
            "flex w-full min-w-0",
            "flex-col items-start",

            /* Mobile */

            "gap-3",
            "mb-7",

            /* Large mobile / tablet */

            "sm:gap-4",
            "sm:mb-8",

            "md:mb-10",

            /* Original desktop layout */

            "lg:flex-row",
            "lg:items-end",
            "lg:justify-between",

            "lg:gap-[var(--card-gap,24px)]",

            "lg:mb-[clamp(28px,3.3vw,64px)]"
          )}
        >
          {/* Section heading */}

          <h2
            id="journey-heading"
            className={cn(
              "m-0",
              "min-w-0 max-w-full",

              "font-sans font-semibold",
              "leading-[1.2]",
              "tracking-normal",
              "text-black",

              "wrap-break-word",

              /* Mobile */

              "text-[clamp(28px,7.5vw,34px)]",

              /* Large mobile / tablet */

              "sm:text-[36px]",
              "md:text-[clamp(36px,4.5vw,48px)]",

              /* Desktop */

              "lg:flex-1",
              "lg:text-[length:var(--platform-heading-size,48px)]",

              "min-[2048px]:text-[64px]"
            )}
          >
            <span className="block">
              Your cargo meets
            </span>

            <span className="block">
              The right journey.
            </span>
          </h2>

          {/* Section description */}

          <p
            className={cn(
              "m-0",
              "w-full min-w-0",

              "max-w-[58ch]",

              "font-sans font-normal",
              "text-text-secondary",
              "wrap-break-word",

              /* Mobile */

              "text-sm",
              "leading-[1.6]",

              /* Tablet */

              "sm:text-[15px]",
              "md:text-base",

              /* Original desktop proportions */

              "lg:w-[46%]",
              "lg:shrink-0",
              "lg:max-w-none",

              "lg:text-body",
              "lg:leading-[1.45]",

              "xl:text-[length:var(--platform-body-size,16px)]"
            )}
          >
            Find trucks travelling your way, or turn
            your planned journey into a cargo
            opportunity. One platform brings both
            sides together.
          </p>
        </header>

        {/* =========================================
            SCROLL-DRIVEN JOURNEY CARD STACK

            Mobile and tablet:
            Standard document flow.

            Desktop:
            Sticky staircase animation.
        ========================================== */}

        <div
          className={cn(
            "relative isolate",
            "flex flex-col",

            "w-full min-w-0",
            "overflow-visible",

            /* Mobile spacing */

            "gap-4",

            /* Large mobile / tablet */

            "sm:gap-5",
            "md:gap-6",

            /* Original desktop spacing */

            "lg:gap-[clamp(24px,2.8vw,56px)]",

            /* Controlled sticky release spacing */

            "[@media(min-width:1024px)_and_(min-height:650px)_and_(prefers-reduced-motion:no-preference)]:pb-[clamp(32px,4vw,64px)]",

            /* Accessibility */

            "motion-reduce:pb-0",
            "print:pb-0!"
          )}
        >
          {journeys.map((item, index) => (
            <JourneyCard
              key={item.title}
              item={item}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}