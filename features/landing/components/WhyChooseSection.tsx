import Image from "next/image";

import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/* =========================================================
   IMAGE ASSETS
========================================================= */

const assets = {
  crane: "/images/landing/crane-hook.png",
  truck: "/images/landing/open-truck.png",
  directions: "/images/landing/directions.png",
  connecting: "/images/landing/connecting.png",
  branding: "/images/landing/cargo-brand.png",
} as const;

/* =========================================================
   SHARED DESIGN STYLES

   All section-specific styles remain local.
   Existing global design tokens are preserved.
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
    "sm:h-full",
    "xl:min-h-[var(--why-row-height)]"
  ),

  wideCard: cn(
    "min-w-0",
    "sm:col-span-2",
    "xl:min-h-[var(--why-row-height)]"
  ),
};

/* =========================================================
   RESPONSIVE IMAGE SIZES
========================================================= */

const smallImageSizes = [
  "(max-width: 639px) 90vw",
  "(max-width: 1279px) 45vw",
  "(max-width: 2048px) 24vw",
  "480px",
].join(", ");

const wideImageSizes = [
  "(max-width: 639px) 85vw",
  "(max-width: 767px) 85vw",
  "(max-width: 1279px) 45vw",
  "(max-width: 2048px) 40vw",
  "960px",
].join(", ");

/* =========================================================
   CARD 01 — ONE PLATFORM

   Mobile and tablet:
   Dedicated artwork space above heading.

   Desktop:
   Original black Figma card.
========================================================= */

function PlatformCard() {
  return (
    <article
      aria-labelledby="why-platform-title"
      className={cn(
        styles.card,
        styles.smallCard,

        "flex flex-col justify-end",

        "border-black",
        "bg-black text-white",

        "min-h-[220px]",
        "sm:min-h-[260px]",
        "md:min-h-[280px]",

        "xl:min-h-[var(--why-row-height)]"
      )}
    >
      {/* Crane artwork */}

      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none",
          "select-none",

          "relative ml-auto",

          "h-[clamp(100px,30vw,150px)]",
          "w-[42%]",

          "sm:h-[130px]",
          "md:h-[150px]",

          "xl:absolute",
          "xl:right-0 xl:top-0",

          "xl:h-[58%]",
          "xl:w-[42%]"
        )}
      >
        <Image
          src={assets.crane}
          alt=""
          fill
          loading="lazy"
          sizes="
            (max-width: 639px) 38vw,
            (max-width: 1279px) 20vw,
            12vw
          "
          draggable={false}
          className="
            object-contain
            object-right-top
          "
        />
      </div>

      {/* Card heading */}

      <div
        className={cn(
          styles.padding,

          "relative z-10",
          "w-full min-w-0",

          "mt-auto",

          "xl:pt-[clamp(100px,9vw,180px)]"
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

        "sm:aspect-auto",
        "sm:min-h-[260px]",

        "md:min-h-[280px]",

        "xl:min-h-[var(--why-row-height)]"
      )}
    >
      <div
        className="
          pointer-events-none
          absolute inset-0
          select-none
        "
      >
        <Image
          src={assets.truck}
          alt="Open cargo transportation truck"
          fill
          loading="lazy"
          sizes={smallImageSizes}
          draggable={false}
          className={cn(
            "object-contain",
            "object-center",

            "p-[3%]",
            "sm:p-[4%]",

            "xl:p-[5%]"
          )}
        />
      </div>
    </div>
  );
}

/* =========================================================
   CARD 03 — YOUR SHIPMENT

   Mobile:
   Vertical layout.

   Tablet:
   Independent text and artwork columns.

   Desktop:
   Original Figma artwork placement.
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

        "xl:block"
      )}
    >
      {/* Card content */}

      <div
        className={cn(
          styles.padding,

          "relative z-10",
          "w-full min-w-0",

          "pb-2",

          "md:pb-[var(--why-card-padding)]",
          "md:pr-2",

          "xl:w-[49%]",
          "xl:pr-0"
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

            "max-w-[42ch]",
            "xl:max-w-none"
          )}
        >
          Book a truck, rent a vehicle, or share
          available cargo space.
        </p>
      </div>

      {/* Shipment direction artwork */}

      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none",
          "select-none",

          "relative ml-auto mt-auto",

          "h-[clamp(160px,48vw,250px)]",
          "w-[90%]",
          "max-w-[420px]",

          "sm:h-[260px]",
          "sm:w-[80%]",

          "md:mt-0",
          "md:h-full",
          "md:min-h-[280px]",
          "md:w-full",
          "md:max-w-none",

          "xl:absolute",
          "xl:right-0 xl:top-0",

          "xl:h-[88%]",
          "xl:min-h-0",
          "xl:w-[58%]"
        )}
      >
        <Image
          src={assets.directions}
          alt=""
          fill
          loading="lazy"
          sizes={wideImageSizes}
          draggable={false}
          className={cn(
            "object-contain",

            "object-right-bottom",

            "md:object-right-center",

            "xl:object-right-top"
          )}
        />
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

        "xl:block"
      )}
    >
      {/* Card content */}

      <div
        className={cn(
          styles.padding,

          "relative z-10",
          "w-full min-w-0",

          "pb-2",

          "md:pb-[var(--why-card-padding)]",
          "md:pr-2",

          "xl:pr-[var(--why-card-padding)]"
        )}
      >
        <h3
          id="why-connecting-title"
          className={cn(
            styles.heading,

            "text-black",

            "xl:max-w-[66%]"
          )}
        >
          <span className="block">
            Connecting both sides
          </span>

          <span className="block">
            of transportation
          </span>
        </h3>

        <p
          className={cn(
            styles.description,

            "max-w-[42ch]",

            "xl:max-w-[43%]"
          )}
        >
          Bring people who need to move cargo
          together with those who provide
          transportation.
        </p>
      </div>

      {/* Transportation network artwork */}

      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none",
          "select-none",

          "relative ml-auto mt-auto",

          "h-[clamp(150px,45vw,240px)]",
          "w-full",

          "sm:h-[260px]",

          "md:mt-0",
          "md:h-full",
          "md:min-h-[280px]",

          "xl:absolute",
          "xl:bottom-0 xl:right-0",

          "xl:h-[94%]",
          "xl:min-h-0",
          "xl:w-[83%]"
        )}
      >
        <Image
          src={assets.connecting}
          alt=""
          fill
          loading="lazy"
          sizes={wideImageSizes}
          draggable={false}
          className="
            object-contain
            object-right-bottom
          "
        />
      </div>
    </article>
  );
}

/* =========================================================
   CARD 05 — EVERY FLEET

   Content-driven height on mobile.
   Equal row height on desktop.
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

        "bg-white",

        "sm:min-h-[240px]",

        "xl:min-h-[var(--why-row-height)]"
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

        "border-black",
        "bg-black",

        "aspect-[1.25/1]",

        "sm:aspect-auto",
        "sm:min-h-[240px]",

        "xl:min-h-[var(--why-row-height)]"
      )}
    >
      <Image
        src={assets.branding}
        alt="Quick Cargo branded packaging and tape"
        fill
        loading="lazy"
        sizes={smallImageSizes}
        draggable={false}
        className={cn(
          "pointer-events-none",
          "select-none",

          "object-cover",
          "object-center"
        )}
      />
    </div>
  );
}

/* =========================================================
   WHY CHOOSE US SECTION

   Server component.
   No client-side JavaScript required.
========================================================= */

export default function WhyChooseSection() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-choose-heading"
      className={cn(
        "section-spacing",

        "relative",
        "w-full min-w-0",

        "bg-white font-sans",

        "scroll-mt-[calc(var(--navbar-height,80px)_+_24px)]",

        /* Preserve original desktop spacing */

        "xl:mt-0!",

        /* =====================================
           MOBILE DESIGN TOKENS
        ====================================== */

        "[--why-card-padding:16px]",

        "[--why-card-title:clamp(22px,5.8vw,26px)]",

        "[--why-body-size:14px]",

        "[--why-description-gap:10px]",

        "[--why-grid-gap:16px]",

        "[--why-row-height:260px]",

        /* Standard mobile */

        "min-[360px]:[--why-card-padding:20px]",

        /* =====================================
           LARGE MOBILE
        ====================================== */

        "sm:[--why-card-padding:24px]",

        "sm:[--why-card-title:26px]",

        "sm:[--why-body-size:15px]",

        "sm:[--why-description-gap:12px]",

        "sm:[--why-grid-gap:20px]",

        /* =====================================
           TABLET
        ====================================== */

        "md:[--why-card-padding:28px]",

        "md:[--why-card-title:28px]",

        "md:[--why-body-size:16px]",

        "md:[--why-grid-gap:24px]",

        /* =====================================
           LAPTOP / TABLET LANDSCAPE
        ====================================== */

        "lg:[--why-card-padding:28px]",

        "lg:[--why-card-title:30px]",

        /* =====================================
           ORIGINAL FIGMA DESKTOP TOKENS
        ====================================== */

        "xl:[--why-card-padding:clamp(24px,2.2vw,44px)]",

        "xl:[--why-card-title:clamp(28px,2.15vw,44px)]",

        "xl:[--why-body-size:var(--platform-body-size,16px)]",

        "xl:[--why-description-gap:clamp(12px,1.3vw,24px)]",

        "xl:[--why-grid-gap:var(--card-gap,24px)]",

        /* Ultra-wide desktop */

        "min-[2048px]:[--why-card-padding:44px]",

        "min-[2048px]:[--why-card-title:44px]"
      )}
    >
      <Container
        variant="hero"
        className="min-w-0"
      >
        {/* =====================================
            SECTION HEADING
        ====================================== */}

        <h2
          id="why-choose-heading"
          className={cn(
            "section-heading",

            "m-0 w-full min-w-0",

            "font-sans font-semibold",

            "text-left text-black",

            "leading-[1.2]",
            "tracking-normal",

            "wrap-break-word",

            /* Mobile */

            "mb-6",

            "text-[clamp(28px,7.5vw,34px)]",

            /* Large mobile */

            "sm:mb-8",
            "sm:text-[36px]",

            /* Tablet */

            "md:mb-10",
            "md:text-[44px]",

            /* Desktop */

            "xl:mb-[clamp(28px,3vw,60px)]",

            "xl:text-[length:var(--platform-heading-size,48px)]"
          )}
        >
          Why Choose Us?
        </h2>

        {/* =====================================
            RESPONSIVE BENTO GRID

            Mobile:
            1 column.

            Tablet:
            2 columns.

            Desktop:
            4 columns.

            Grid rows grow with content.
        ====================================== */}

        <div
          className={cn(
            "relative",

            "grid",
            "w-full min-w-0",

            "grid-cols-[minmax(0,1fr)]",

            "items-stretch",

            "gap-[var(--why-grid-gap)]",

            /* Tablet */

            "sm:grid-cols-[repeat(2,minmax(0,1fr))]",

            /* Desktop Bento */

            "xl:grid-cols-[repeat(4,minmax(0,1fr))]",

            "xl:@container",

            "xl:[--why-row-height:max(280px,21.6cqw)]"
          )}
        >
          {/* Row 01 */}

          <PlatformCard />

          <TruckCard />

          <ShipmentCard />

          {/* Row 02 */}

          <ConnectingCard />

          <FleetCard />

          <BrandingCard />
        </div>
      </Container>
    </section>
  );
}