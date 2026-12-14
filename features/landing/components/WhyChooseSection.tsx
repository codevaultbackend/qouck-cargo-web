import Image from "next/image";

import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const assets = {
  crane: "/images/landing/cargo-crane.svg",
  truck: "/images/landing/open-truck.png",
  directions: "/images/landing/directions.png",
  connecting: "/images/landing/connecting.png",
  branding: "/images/landing/cargo-brand.png",
} as const;

/* =========================================================
   SHARED STYLES
========================================================= */

const styles = {
  card: cn(
    "relative isolate",
    "w-full min-w-0",
    "overflow-hidden",
    "rounded-card",
    "border border-stroke"
  ),

  heading: cn(
    "m-0 max-w-full",
    "font-sans font-semibold",
    "leading-[1.2] tracking-normal",
    "wrap-break-word",
    "text-[length:var(--why-card-title)]"
  ),

  description: cn(
    "mb-0 w-full min-w-0",
    "font-sans font-normal",
    "text-text-secondary",
    "wrap-break-word",
    "leading-[1.55]",
    "text-[length:var(--why-body-size)]",
    "mt-[var(--why-description-gap)]",
    "xl:leading-[1.45]"
  ),

  padding: "p-[var(--why-card-padding)]",

  smallCard: cn(
    "min-w-0",
    "min-h-[240px]",
    "md:min-h-[280px]",
    "xl:min-h-[var(--why-row-height)]"
  ),

  wideCard: cn(
    "min-w-0",
    "sm:col-span-2",
    "xl:min-h-[var(--why-row-height)]"
  ),

  artwork: cn(
    "pointer-events-none",
    "select-none",
    "min-w-0",
    "min-h-0",
    "shrink-0"
  ),
};

/* =========================================================
   RESPONSIVE IMAGE SIZES
========================================================= */

const imageSizes = {
  small: [
    "(max-width: 639px) 100vw",
    "(max-width: 1279px) 50vw",
    "25vw",
  ].join(", "),

  wide: [
    "(max-width: 639px) 100vw",
    "(max-width: 767px) 100vw",
    "(max-width: 1279px) 50vw",
    "27vw",
  ].join(", "),

  crane: [
    "(max-width: 639px) 45vw",
    "(max-width: 1279px) 25vw",
    "15vw",
  ].join(", "),
};

/* =========================================================
   CARD 01 — ONE PLATFORM
========================================================= */

function PlatformCard() {
  return (
    <article
      aria-labelledby="why-platform-title"
      className={cn(
        styles.card,
        styles.smallCard,
        "flex flex-col",
        "border-black bg-black text-white"
      )}
    >
      {/* Dedicated artwork space */}

      <div
        aria-hidden="true"
        className={cn(
          styles.artwork,
          "relative ml-auto shrink-0",
          "h-[120px] w-[45%]",
          "sm:h-[140px]",
          "md:h-[150px]",
          "xl:h-[clamp(110px,10vw,210px)]",
          "xl:w-[48%]"
        )}
      >
        <Image
          src={assets.crane}
          alt=""
          fill
          loading="eager"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
          sizes={imageSizes.crane}
          draggable={false}
          className="object-contain object-right-top"
        />
      </div>

      {/* Content remains in normal layout flow */}

      <div
        className={cn(
          styles.padding,
          "relative z-10 mt-auto",
          "w-full min-w-0",
          "pt-2"
        )}
      >
        <h3
          id="why-platform-title"
          className={cn(
            styles.heading,
            "text-white"
          )}
        >
          <span className="block">
            One platform.
          </span>

          <span className="block">
            Endless
          </span>

          <span className="block">
            possibilities
          </span>
        </h3>
      </div>
    </article>
  );
}

/* =========================================================
   CARD 02 — OPEN CARGO TRUCK
========================================================= */

function TruckCard() {
  return (
    <div
      className={cn(
        styles.card,
        styles.smallCard,
        "flex items-center justify-center",
        "bg-white",
        "aspect-[1.25/1]",
        "sm:aspect-auto"
      )}
    >
      <div
        className={cn(
          styles.artwork,
          "absolute inset-3",
          "sm:inset-4",
          "xl:inset-5"
        )}
      >
        <Image
          src={assets.truck}
          alt="Open cargo transportation truck"
          fill
          loading="eager"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
          sizes={imageSizes.small}
          draggable={false}
          className="object-contain object-center"
        />
      </div>
    </div>
  );
}

/* =========================================================
   CARD 03 — YOUR SHIPMENT
========================================================= */

function ShipmentCard() {
  return (
    <article
      aria-labelledby="why-shipment-title"
      className={cn(
        styles.card,
        styles.wideCard,
        "bg-white",
        "flex flex-col",
        "md:grid",
        "md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
        "md:items-stretch",
        "md:min-h-[280px]",
        "xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
      )}
    >
      {/* Content */}

      <div
        className={cn(
          styles.padding,
          "relative z-10",
          "w-full min-w-0",
          "pb-2",
          "md:pb-[var(--why-card-padding)]",
          "md:pr-0"
        )}
      >
        <h3
          id="why-shipment-title"
          className={cn(
            styles.heading,
            "text-black"
          )}
        >
          <span className="block">
            Your shipment.
          </span>

          <span className="block">
            Your choice.
          </span>
        </h3>

        <p
          className={cn(
            styles.description,
            "max-w-[42ch]"
          )}
        >
          Book a truck, rent a vehicle, or share
          available cargo space.
        </p>
      </div>

      {/* Stable artwork container */}

      <div
        aria-hidden="true"
        className={cn(
          styles.artwork,
          "relative ml-auto",
          "w-full",
          "md:self-stretch",
          "h-[clamp(180px,48vw,260px)]",
          "sm:h-[280px]",
          "md:h-auto",
          "md:min-h-[280px]",
          "xl:min-h-[var(--why-row-height)]"
        )}
      >
        <div
          className={cn(
            "absolute inset-0",
            "md:bottom-3 md:top-3",
            "xl:bottom-4 xl:top-4"
          )}
        >
          <Image
            src={assets.directions}
            alt=""
            fill
            loading="eager"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
            sizes={imageSizes.wide}
            draggable={false}
            className={cn(
              "object-contain",
              "object-right-bottom",
              "md:object-right-center",
              "xl:object-right-top"
            )}
          />
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   CARD 04 — CONNECTING BOTH SIDES
========================================================= */

function ConnectingCard() {
  return (
    <article
      aria-labelledby="why-connecting-title"
      className={cn(
        styles.card,
        styles.wideCard,
        "bg-white",
        "flex flex-col",
        "md:grid",
        "md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
        "md:items-stretch",
        "md:min-h-[280px]",
        "xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
      )}
    >
      {/* Content */}

      <div
        className={cn(
          styles.padding,
          "relative z-10",
          "w-full min-w-0",
          "pb-2",
          "md:pb-[var(--why-card-padding)]",
          "md:pr-0"
        )}
      >
        <h3
          id="why-connecting-title"
          className={cn(
            styles.heading,
            "text-black"
          )}
        >
          Connecting both sides of transportation
        </h3>

        <p
          className={cn(
            styles.description,
            "max-w-[42ch]"
          )}
        >
          Bring people who need to move cargo
          together with those who provide
          transportation.
        </p>
      </div>

      {/* Independent artwork column */}

      <div
        aria-hidden="true"
        className={cn(
          styles.artwork,
          "relative w-full",
          "md:self-stretch",
          "h-[clamp(180px,45vw,260px)]",
          "sm:h-[280px]",
          "md:h-auto",
          "md:min-h-[280px]",
          "xl:min-h-[var(--why-row-height)]"
        )}
      >
        <div
          className={cn(
            "absolute inset-0",
            "md:top-4",
            "xl:top-6"
          )}
        >
          <Image
            src={assets.connecting}
            alt=""
            fill
            loading="eager"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
            sizes={imageSizes.wide}
            draggable={false}
            className="object-contain object-right-bottom"
          />
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   CARD 05 — EVERY FLEET
========================================================= */

function FleetCard() {
  return (
    <article
      aria-labelledby="why-fleet-title"
      className={cn(
        styles.card,
        styles.smallCard,
        styles.padding,
        "flex flex-col items-start",
        "bg-white"
      )}
    >
      <h3
        id="why-fleet-title"
        className={cn(
          styles.heading,
          "text-black"
        )}
      >
        Every fleet has a place
      </h3>

      <p
        className={cn(
          styles.description,
          "max-w-[46ch]",
          "xl:max-w-none"
        )}
      >
        Whether you operate one truck or manage
        multiple vehicles and drivers, manage your
        transportation operations through one
        platform.
      </p>
    </article>
  );
}

/* =========================================================
   CARD 06 — QUICK CARGO BRANDING
========================================================= */

function BrandingCard() {
  return (
    <div
      className={cn(
        styles.card,
        styles.smallCard,
        "border-black bg-black",
        "aspect-[1.25/1]",
        "sm:aspect-auto"
      )}
    >
      <div
        className={cn(
          styles.artwork,
          "absolute inset-0"
        )}
      >
        <Image
          src={assets.branding}
          alt="Quick Cargo branded packaging and tape"
          fill
          loading="eager"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
          sizes={imageSizes.small}
          draggable={false}
          className="object-contain object-center"
        />
      </div>
    </div>
  );
}

/* =========================================================
   WHY CHOOSE US SECTION
========================================================= */

export default function WhyChooseSection() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-choose-heading"
      className={cn(
        "section-spacing",
        "relative w-full min-w-0",
        "bg-white font-sans",
        "scroll-mt-[calc(var(--navbar-height,80px)_+_24px)]",
        "xl:mt-0!",

        /* Mobile tokens */

        "[--why-card-padding:16px]",
        "[--why-card-title:clamp(22px,5.8vw,26px)]",
        "[--why-body-size:14px]",
        "[--why-description-gap:10px]",
        "[--why-grid-gap:16px]",
        "[--why-row-height:280px]",

        "min-[360px]:[--why-card-padding:20px]",

        /* Large mobile */

        "sm:[--why-card-padding:24px]",
        "sm:[--why-card-title:26px]",
        "sm:[--why-body-size:15px]",
        "sm:[--why-description-gap:12px]",
        "sm:[--why-grid-gap:20px]",

        /* Tablet */

        "md:[--why-card-padding:28px]",
        "md:[--why-card-title:28px]",
        "md:[--why-body-size:16px]",
        "md:[--why-grid-gap:24px]",

        /* Small laptop */

        "lg:[--why-card-padding:28px]",
        "lg:[--why-card-title:30px]",

        /* Desktop and laptop */

        "xl:[--why-card-padding:clamp(20px,1.9vw,44px)]",
        "xl:[--why-card-title:clamp(26px,2.15vw,44px)]",
        "xl:[--why-body-size:var(--platform-body-size,16px)]",
        "xl:[--why-description-gap:clamp(12px,1.3vw,24px)]",
        "xl:[--why-grid-gap:var(--card-gap,24px)]",

        /* Stable row sizing */

        "xl:[--why-row-height:clamp(280px,22vw,440px)]",

        /* Ultra-wide desktop */

        "min-[2048px]:[--why-card-padding:44px]",
        "min-[2048px]:[--why-card-title:44px]"
      )}
    >
      <Container
        variant="hero"
        className="min-w-0"
      >
        {/* Section heading */}

        <h2
          id="why-choose-heading"
          className={cn(
            "section-heading",
            "m-0 w-full min-w-0",
            "font-sans font-semibold",
            "text-left text-black",
            "leading-[1.2] tracking-normal",
            "wrap-break-word",

            "mb-6",
            "text-[clamp(28px,7.5vw,34px)]",

            "sm:mb-8",
            "sm:text-[36px]",

            "md:mb-10",
            "md:text-[44px]",

            "xl:mb-[clamp(28px,3vw,60px)]",
            "xl:text-[length:var(--platform-heading-size,48px)]"
          )}
        >
          Why Choose Us?
        </h2>

        {/* Responsive Bento grid */}

        <div
          className={cn(
            "relative grid",
            "w-full min-w-0",
            "items-stretch",
            "auto-rows-auto",
            "gap-[var(--why-grid-gap)]",

            /* Mobile */

            "grid-cols-[minmax(0,1fr)]",

            /* Tablet and small laptops */

            "sm:grid-cols-[repeat(2,minmax(0,1fr))]",

            /* Desktop */

            "xl:grid-cols-[repeat(4,minmax(0,1fr))]"
          )}
        >
          <PlatformCard />

          <TruckCard />

          <ShipmentCard />

          <ConnectingCard />

          <FleetCard />

          <BrandingCard />
        </div>
      </Container>
    </section>
  );
}