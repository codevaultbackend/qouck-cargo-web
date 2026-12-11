"use client";

import { useId, useState } from "react";
import Image from "next/image";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  type Transition,
} from "motion/react";

import { cn } from "@/lib/utils";

/* =========================================================
   TYPES
========================================================= */

type ServiceMode = "ship" | "transport";

type CardId = "card-a" | "card-b" | "card-c";

type ServiceItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  featured: boolean;
  contentClassName: string;
  artworkClassName: string;
  imageClassName: string;
};

type ServiceSlot = {
  id: CardId;
  ship: {
    position: string;
    content: ServiceItem;
  };
  transport: {
    position: string;
    content: ServiceItem;
  };
};

/* =========================================================
   ANIMATION CONFIGURATION
========================================================= */

const LAYOUT_TRANSITION: Transition = {
  type: "spring",
  stiffness: 190,
  damping: 28,
  mass: 0.85,
};

const CONTENT_TRANSITION: Transition = {
  duration: 0.22,
  ease: [0.22, 1, 0.36, 1],
};

const INSTANT_TRANSITION: Transition = {
  duration: 0,
};

/* =========================================================
   RESPONSIVE ARTWORK CONFIGURATION

   Mobile:
   Compact artwork with natural document flow.

   Tablet:
   Controlled image heights.

   Desktop:
   Original Figma artwork positioning.
========================================================= */

const STANDARD_ARTWORK = cn(
  "relative w-full shrink-0",

  "h-[clamp(160px,48vw,260px)]",

  "sm:h-[280px]",
  "md:h-[220px]",

  "lg:absolute lg:bottom-0 lg:right-0"
);

const FEATURED_ARTWORK = cn(
  "relative w-full shrink-0",

  "h-[clamp(240px,72vw,360px)]",

  "sm:h-[380px]",
  "md:h-[360px]",

  "lg:absolute lg:bottom-0 lg:left-0"
);

/* =========================================================
   TOGGLE OPTIONS
========================================================= */

const tabs = [
  {
    value: "ship",
    label: "I Want To Ship",
  },
  {
    value: "transport",
    label: "I Provide Transport",
  },
] as const;

/* =========================================================
   SERVICE CONFIGURATION

   Persistent card identities:

   Card A:
   Book Truck -> Manage Fleet

   Card B:
   Rent Truck -> List Journeys

   Card C:
   Share Space -> Manage Deliveries
========================================================= */

const serviceSlots: readonly ServiceSlot[] = [
  {
    id: "card-a",

    ship: {
      position: cn(
        "md:col-start-1 md:row-start-1",

        "lg:col-start-1 lg:row-start-1",
        "lg:row-span-1"
      ),

      content: {
        id: "book-truck",

        title: "Book a truck.",

        description:
          "Find the right truck for your shipment and book transportation.",

        image: "/images/landing/book-truck.png",

        featured: false,

        contentClassName:
          "lg:max-w-[48%]",

        artworkClassName: cn(
          STANDARD_ARTWORK,

          "lg:h-[92%]",
          "lg:w-[51%]"
        ),

        imageClassName: cn(
          "object-contain object-bottom",
          "lg:object-right-bottom"
        ),
      },
    },

    transport: {
      position: cn(
        "md:col-start-2 md:row-start-2",

        "lg:col-start-2 lg:row-start-2",
        "lg:row-span-1"
      ),

      content: {
        id: "manage-fleet",

        title: "Manage your fleet.",

        description:
          "List your trucks and manage your drivers from one platform.",

        image: "/images/landing/fleet.png",

        featured: false,

        contentClassName:
          "lg:max-w-[49%]",

        artworkClassName: cn(
          STANDARD_ARTWORK,

          "lg:h-full",
          "lg:w-[53%]"
        ),

        imageClassName: cn(
          "object-contain object-bottom",
          "lg:object-right-bottom"
        ),
      },
    },
  },

  {
    id: "card-b",

    ship: {
      position: cn(
        "md:col-start-2 md:row-start-1",

        "lg:col-start-1 lg:row-start-2",
        "lg:row-span-1"
      ),

      content: {
        id: "rent-truck",

        title: "Rent a truck.",

        description:
          "Find a vehicle for your transportation requirements.",

        image: "/images/landing/rent-truck.png",

        featured: false,

        contentClassName:
          "lg:max-w-[49%]",

        artworkClassName: cn(
          STANDARD_ARTWORK,

          "lg:h-[68%]",
          "lg:w-[58%]"
        ),

        imageClassName: cn(
          "object-contain object-bottom",
          "lg:object-right-bottom"
        ),
      },
    },

    transport: {
      position: cn(
        "md:col-span-2 md:row-start-1",

        "lg:col-span-1",
        "lg:col-start-1 lg:row-start-1",
        "lg:row-span-2"
      ),

      content: {
        id: "list-journeys",

        title: "List journeys",

        description:
          "Already heading somewhere? List your planned journey and accept suitable cargo bookings along the way.",

        image: "/images/landing/journey.png",

        featured: true,

        contentClassName:
          "lg:max-w-[52%]",

        artworkClassName: cn(
          FEATURED_ARTWORK,

          "lg:h-[68%]",
          "lg:w-full"
        ),

        imageClassName:
          "object-contain object-bottom",
      },
    },
  },

  {
    id: "card-c",

    ship: {
      position: cn(
        "md:col-span-2 md:row-start-2",

        "lg:col-span-1",
        "lg:col-start-2 lg:row-start-1",
        "lg:row-span-2"
      ),

      content: {
        id: "share-space",

        title: "Share cargo space.",

        description:
          "Find trucks travelling along your route and make use of available cargo space.",

        image: "/images/landing/share-space.png",

        featured: true,

        contentClassName:
          "lg:max-w-[65%]",

        artworkClassName: cn(
          FEATURED_ARTWORK,

          "lg:h-[71%]",
          "lg:w-full"
        ),

        imageClassName:
          "object-contain object-bottom",
      },
    },

    transport: {
      position: cn(
        "md:col-start-1 md:row-start-2",

        "lg:col-start-2 lg:row-start-1",
        "lg:row-span-1"
      ),

      content: {
        id: "manage-deliveries",

        title: "Manage Deliveries",

        description:
          "Handle bookings, create journeys and assign deliveries to your drivers.",

        image:
          "/images/landing/platform-truck (2).png",

        featured: false,

        contentClassName:
          "lg:max-w-[48%]",

        artworkClassName: cn(
          STANDARD_ARTWORK,

          "lg:h-[92%]",
          "lg:w-[56%]"
        ),

        imageClassName: cn(
          "object-contain object-bottom",
          "lg:object-right-bottom"
        ),
      },
    },
  },
];

/* =========================================================
   SERVICE ORDER

   DOM order matches the intended visual order.

   Persistent React keys preserve card identity
   during animated repositioning.
========================================================= */

const serviceOrder: Record<
  ServiceMode,
  readonly CardId[]
> = {
  ship: [
    "card-a",
    "card-b",
    "card-c",
  ],

  transport: [
    "card-b",
    "card-c",
    "card-a",
  ],
};

/* =========================================================
   SERVICE ARTWORK
========================================================= */

function ServiceArtwork({
  item,
}: {
  item: ServiceItem;
}) {
  const [failed, setFailed] = useState(false);

  const sizes = item.featured
    ? [
        "(max-width: 639px) 90vw",
        "(max-width: 767px) 85vw",
        "(max-width: 1023px) 85vw",
        "(max-width: 1800px) 45vw",
        "800px",
      ].join(", ")
    : [
        "(max-width: 639px) 90vw",
        "(max-width: 767px) 85vw",
        "(max-width: 1023px) 42vw",
        "(max-width: 1800px) 27vw",
        "450px",
      ].join(", ");

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none",
        "relative min-w-0",
        "mt-auto shrink-0",
        "overflow-hidden",

        "lg:mt-0",

        item.artworkClassName
      )}
    >
      {!failed && (
        <Image
          src={item.image}
          alt=""
          fill
          sizes={sizes}
          draggable={false}
          className={cn(
            "pointer-events-none",
            "select-none",
            item.imageClassName
          )}
          onError={() => {
            setFailed(true);

            if (
              process.env.NODE_ENV ===
              "development"
            ) {
              console.warn(
                `[ServicesSection] Unable to load image: ${item.image}`
              );
            }
          }}
        />
      )}
    </div>
  );
}

/* =========================================================
   SERVICE CARD

   Outer card:
   Persistent identity and position animation.

   Inner content:
   Independent opacity transition.

   Mobile / Tablet:
   Normal document flow.

   Desktop:
   Original absolute artwork layout.
========================================================= */

function ServiceCard({
  slot,
  mode,
  reducedMotion,
}: {
  slot: ServiceSlot;
  mode: ServiceMode;
  reducedMotion: boolean;
}) {
  const headingId = useId();

  const configuration = slot[mode];

  const item = configuration.content;

  return (
    <motion.article
      aria-labelledby={headingId}
      layout={
        reducedMotion
          ? false
          : "position"
      }
      initial={false}
      transition={
        reducedMotion
          ? INSTANT_TRANSITION
          : LAYOUT_TRANSITION
      }
      className={cn(
        "cargo-card",

        "relative isolate",
        "flex h-full w-full min-w-0",
        "flex-col",

        "overflow-hidden",
        "rounded-card",
        "border border-stroke",
        "bg-white!",

        "min-h-0!",

        "lg:block",

        configuration.position
      )}
    >
      <AnimatePresence
        initial={false}
        mode="popLayout"
      >
        <motion.div
          key={item.id}
          initial={
            reducedMotion
              ? false
              : { opacity: 0 }
          }
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={
            reducedMotion
              ? INSTANT_TRANSITION
              : CONTENT_TRANSITION
          }
          className={cn(
            "relative",
            "flex h-full w-full min-w-0",
            "flex-col",

            "lg:block"
          )}
        >
          {/* =================================
              SERVICE TEXT CONTENT
          ================================= */}

          <div
            className={cn(
              "relative z-10",
              "w-full min-w-0",

              "p-5 pb-3",

              "sm:p-6 sm:pb-4",
              "md:p-5 md:pb-4",

              "lg:p-[var(--card-padding)]",

              item.contentClassName
            )}
          >
            <h3
              id={headingId}
              className={cn(
                "card-heading",

                "max-w-full",
                "font-sans font-semibold",
                "text-black",

                "wrap-break-word",

                "text-[clamp(21px,5.5vw,26px)]",
                "leading-[1.2]",

                "sm:text-[28px]",
                "md:text-[24px]",

                "lg:text-[length:var(--text-h3,28px)]"
              )}
            >
              {item.title}
            </h3>

            <p
              className={cn(
                "body-copy",

                "mt-2.5",
                "w-full min-w-0",
                "max-w-[44ch]",

                "text-sm font-normal",
                "leading-[1.6]",
                "text-text-secondary",

                "wrap-break-word",

                "sm:mt-3 sm:text-[15px]",
                "md:text-sm",

                "lg:max-w-none",
                "lg:text-[length:var(--text-body,16px)]",
                "lg:leading-[1.45]"
              )}
            >
              {item.description}
            </p>
          </div>

          {/* =================================
              SERVICE ARTWORK
          ================================= */}

          <ServiceArtwork
            key={item.image}
            item={item}
          />
        </motion.div>
      </AnimatePresence>
    </motion.article>
  );
}

/* =========================================================
   SERVICE TOGGLE

   Animated black indicator.

   Mobile:
   Compact but accessible buttons.

   Desktop:
   Original pill-shaped design.
========================================================= */

function ServiceToggle({
  mode,
  onChange,
  reducedMotion,
  gridId,
}: {
  mode: ServiceMode;
  onChange: (mode: ServiceMode) => void;
  reducedMotion: boolean;
  gridId: string;
}) {
  return (
    <div
      role="group"
      aria-label="Cargo service category"
      className={cn(
        "relative isolate",
        "mx-auto mt-6",

        "grid w-full min-w-0",
        "max-w-[440px]",
        "grid-cols-2",

        "rounded-pill",
        "border border-stroke",
        "bg-white p-1",

        "sm:mt-8"
      )}
    >
      {/* =====================================
          ANIMATED BACKGROUND INDICATOR
      ===================================== */}

      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          x: mode === "ship"
            ? "0%"
            : "100%",
        }}
        transition={
          reducedMotion
            ? INSTANT_TRANSITION
            : {
                type: "spring",
                stiffness: 340,
                damping: 34,
                mass: 0.8,
              }
        }
        className="
          pointer-events-none
          absolute
          inset-y-1
          left-1
          z-0

          w-[calc((100%-8px)/2)]

          rounded-pill
          bg-black
        "
      />

      {/* =====================================
          INTERACTIVE TOGGLE BUTTONS
      ===================================== */}

      {tabs.map(({ value, label }) => {
        const selected = mode === value;

        return (
          <button
            key={value}
            type="button"
            aria-pressed={selected}
            aria-controls={gridId}
            onClick={() => {
              if (!selected) {
                onChange(value);
              }
            }}
            className={cn(
              "relative z-10",

              "flex min-h-11 min-w-0",
              "items-center justify-center",

              "rounded-pill",
              "px-2 py-3",

              "cursor-pointer",
              "touch-manipulation",

              "text-center",
              "text-[12px]",
              "font-semibold",
              "leading-[1.25]",

              "sm:min-h-14",
              "sm:px-4",
              "sm:text-body-small",

              "transition-colors",
              "duration-150",

              "focus-visible:outline-2",
              "focus-visible:outline-offset-2",
              "focus-visible:outline-black",

              "motion-reduce:transition-none",

              selected
                ? "text-white"
                : "text-black"
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

/* =========================================================
   INTERACTIVE SERVICES
========================================================= */

function ServicesInteractive() {
  const [mode, setMode] =
    useState<ServiceMode>("ship");

  const prefersReducedMotion =
    useReducedMotion();

  const reducedMotion =
    Boolean(prefersReducedMotion);

  const gridId = useId();

  const layoutGroupId = useId();

  const orderedSlots = serviceOrder[mode]
    .map((id) =>
      serviceSlots.find(
        (slot) => slot.id === id
      )
    )
    .filter(
      (slot): slot is ServiceSlot =>
        slot !== undefined
    );

  return (
    <>
      <ServiceToggle
        mode={mode}
        onChange={setMode}
        reducedMotion={reducedMotion}
        gridId={gridId}
      />

      {/* Accessible selected-state feedback */}

      <p
        role="status"
        aria-live="polite"
        className="sr-only"
      >
        {mode === "ship"
          ? "Showing cargo shipping services."
          : "Showing transport provider services."}
      </p>

      <LayoutGroup id={layoutGroupId}>
        <div
          id={gridId}
          className={cn(
            "relative",
            "mt-6 w-full min-w-0",

            "grid",
            "grid-cols-[minmax(0,1fr)]",
            "items-stretch",

            "gap-4",

            "sm:mt-8 sm:gap-5",

            /* Tablet */

            "md:mt-10",
            "md:grid-cols-[repeat(2,minmax(0,1fr))]",
            "md:auto-rows-auto",
            "md:gap-5",

            /* Desktop Bento layout */

            "lg:mt-12",
            "lg:grid-cols-2",
            "lg:grid-rows-[repeat(2,minmax(0,1fr))]",
            "lg:gap-[var(--card-gap)]",

            /* Original desktop proportions */

            "lg:h-[clamp(520px,43.5vw,780px)]",
            "lg:min-h-[520px]"
          )}
        >
          {orderedSlots.map((slot) => (
            <ServiceCard
              key={slot.id}
              slot={slot}
              mode={mode}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </LayoutGroup>
    </>
  );
}

/* =========================================================
   MAIN SERVICES SECTION
========================================================= */

export default function ServicesSection() {
  return (
    <section
      id="features"
      aria-labelledby="services-heading"
      className={cn(
        "section-spacing",

        "relative",
        "w-full min-w-0",

        "overflow-x-clip",
        "bg-white"
      )}
    >
      {/* =====================================
          SECTION-SPECIFIC CONTAINER

          Desktop width preserved.
          Mobile gutters remain consistent.
      ===================================== */}

      <div
        className={cn(
          "mx-auto min-w-0",

          "w-[calc(100%-32px)]",

          "sm:w-[calc(100%-48px)]",

          "md:w-[calc(100%-64px)]",

          "lg:w-[90%]",

          "max-w-[1600px]"
        )}
      >
        <h2
          id="services-heading"
          className={cn(
            "section-heading",

            "mx-auto",
            "w-full min-w-0",
            "max-w-[24ch]",

            "font-sans font-semibold",
            "text-center",
            "text-balance",
            "text-black",

            "text-[clamp(28px,7vw,36px)]",
            "leading-[1.2]",

            "sm:text-[40px]",

            "md:text-[44px]",

            "lg:max-w-none",
            "lg:text-[length:var(--text-h2,36px)]"
          )}
        >
          Everything you need to move cargo.
        </h2>

        <ServicesInteractive />
      </div>
    </section>
  );
}