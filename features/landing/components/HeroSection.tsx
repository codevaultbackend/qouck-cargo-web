
import Image from "next/image";
import { Download, ChevronRight } from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import HeroArtwork from "./HeroArtwork";

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="
        relative
        isolate
        w-full
        min-w-0
        overflow-clip
        bg-white
      "
    >
      <Container
        variant="hero"
        className="
          relative
          grid
          w-full
          min-w-0
          min-h-0!
          grid-cols-[minmax(0,1fr)]
          items-start
          pb-0!

          gap-y-7
          sm:gap-y-8
          md:gap-y-10
          lg:gap-y-0

          max-lg:[--hero-fluid-artwork:clamp(180px,58vw,340px)]
          max-sm:[--hero-fluid-artwork:clamp(160px,68vw,300px)]
        "
      >
        {/* =====================================
            STATIC HERO CONTENT

            Mobile:
            Centered and container-aware.

            Tablet:
            Controlled typography and spacing.

            Desktop:
            Original Figma layout preserved.
        ====================================== */}

        <div
          data-hero-content
          className="
            relative
            isolate
            z-20

            w-full
            min-w-0
            max-w-full
            self-start

            text-center

            max-lg:[container-type:inline-size]

            pt-[calc(var(--navbar-height,72px)+24px)]
            sm:pt-[calc(var(--navbar-height,72px)+32px)]
            md:pt-[calc(var(--navbar-height,72px)+40px)]

            lg:col-start-1
            lg:row-start-1
            lg:w-[var(--hero-content-width)]
            lg:pt-[var(--hero-fluid-content-top)]
            lg:pb-8
            lg:text-left
          "
        >
          {/* =====================================
              HERO HEADING

              Container-relative typography
              prevents horizontal overflow.

              Desktop typography remains
              unchanged.
          ====================================== */}

          <h1
            id="hero-title"
            aria-label="Ship Smarter. Deliver Faster."
            className="
              relative
              isolate

              w-full
              min-w-0
              max-w-full

              font-sans
              font-medium
              leading-[1.04]
              tracking-display
              text-black

              text-[length:min(11.5vw,11.8cqw,52px)]

              sm:text-[length:min(10vw,11.8cqw,64px)]
              md:text-[length:min(9vw,11.8cqw,76px)]

              lg:text-[length:var(--hero-fluid-display)]
              lg:leading-[1.02]

              [--hero-parcel-size:1.16em]
              [--hero-parcel-slot:0.62em]
              [--hero-parcel-position:43%]
              [--hero-parcel-shift:0em]

              sm:[--hero-parcel-size:1.22em]
              sm:[--hero-parcel-slot:0.65em]

              lg:[--hero-parcel-size:1.32em]
              lg:[--hero-parcel-slot:0.68em]
              lg:[--hero-parcel-position:42%]
              lg:[--hero-parcel-shift:0.025em]
            "
          >
            {/* FIRST HEADING LINE */}

            <span
              aria-hidden="true"
              className="
                relative
                mx-auto

                flex
                w-fit
                max-w-full

                items-baseline
                justify-center
                whitespace-nowrap

                lg:mx-0
                lg:justify-start
              "
            >
              {/* SHIP */}

              <span
                className="
                  relative
                  inline-block
                  shrink-0
                "
              >
                Ship
              </span>

              {/* =====================================
                  PARCEL ARTWORK

                  Responsive inline slot.
                  Does not affect heading height.
              ====================================== */}

              <span
                className="
                  pointer-events-none
                  relative
                  z-30

                  inline-block
                  h-[1em]
                  w-[var(--hero-parcel-slot)]
                  shrink-0
                  self-center

                  select-none
                "
              >
                <Image
                  src="/images/landing/herobox.png"
                  alt=""
                  width={240}
                  height={240}
                  sizes="
                    (max-width: 479px) 64px,
                    (max-width: 767px) 80px,
                    (max-width: 1023px) 100px,
                    (max-width: 1535px) 180px,
                    240px
                  "
                  draggable={false}
                  className="
                    pointer-events-none
                    absolute
                    z-30

                    top-[var(--hero-parcel-position)]
                    left-[calc(50%_+_var(--hero-parcel-shift))]

                    size-[var(--hero-parcel-size)]
                    max-w-none

                    -translate-x-1/2
                    -translate-y-1/2

                    select-none
                    object-contain
                  "
                />
              </span>

              {/* SMARTER */}

              <span
                className="
                  relative
                  inline-block
                  shrink-0
                "
              >
                Smarter
              </span>
            </span>

            {/* SECOND HEADING LINE */}

            <span
              aria-hidden="true"
              className="
                relative
                mt-[0.025em]
                block
                w-full
                whitespace-nowrap
              "
            >
              Deliver Faster
            </span>
          </h1>

          {/* =====================================
              HERO DESCRIPTION

              Mobile and tablet:
              Natural wrapping and readable
              line lengths.

              Desktop:
              Original two-line presentation.
          ====================================== */}

          <p
            className="
              mx-auto
              mt-4

              w-full
              min-w-0
              max-w-[34rem]

              text-body-small
              font-normal
              leading-[1.6]
              tracking-hero-body
              text-text-secondary

              sm:mt-5
              sm:max-w-[36rem]
              sm:text-body

              md:mt-6
              md:max-w-[40rem]

              lg:mx-0
              lg:mt-hero-description
              lg:flex
              lg:max-w-[760px]
              lg:flex-col
              lg:gap-0
              lg:leading-[1.4]
            "
          >
            <span>
              Manage your global logistics with
              unparalleled ease.
            </span>{" "}

            <span>
              Quick Cargo ensures reliable,
              real-time tracking and safe delivery
              to over 200+ cities
            </span>
          </p>

          {/* =====================================
              HERO CTA BUTTONS

              Small mobile:
              Full-width stacked buttons.

              Standard mobile/tablet:
              Centered inline buttons.

              Desktop:
              Original alignment and spacing.
          ====================================== */}

          <div
            className="
              mx-auto
              mt-5

              flex
              w-full
              min-w-0
              max-w-[28rem]

              flex-wrap
              items-center
              justify-center
              gap-2.5

              max-[359px]:max-w-[280px]
              max-[359px]:flex-col
              max-[359px]:items-stretch

              sm:mt-6
              sm:gap-3

              md:mt-7

              lg:mx-0
              lg:mt-hero-actions
              lg:max-w-none
              lg:justify-start
              lg:gap-hero-action-gap
            "
          >
            <Button
              href="#download"
              variant="soft"
              size="hero"
              className="
                shrink-0
                justify-center
                whitespace-nowrap

                max-[359px]:w-full

                max-sm:min-h-11
                max-sm:px-3
                max-sm:text-body-small

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-black
                focus-visible:ring-offset-4
              "
            >
              Download Now

              <Download
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
                className="
                  shrink-0
                  max-sm:size-4
                "
              />
            </Button>

            <Button
              href="#how-it-works"
              variant="outline"
              size="hero"
              className="
                shrink-0
                justify-center
                whitespace-nowrap

                max-[359px]:w-full

                max-sm:min-h-11
                max-sm:px-3
                max-sm:text-body-small

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-black
                focus-visible:ring-offset-4
              "
            >
              See how it works

              <ChevronRight
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
                className="
                  shrink-0
                  max-sm:size-4
                "
              />
            </Button>
          </div>
        </div>

        {/* =====================================
            INDEPENDENT CRANE ANIMATION

            Existing animation preserved.

            Mobile and tablet artwork dimensions
            are controlled through inherited
            responsive CSS variables.

            Desktop artwork dimensions continue
            using the original design tokens.
        ====================================== */}

        <HeroArtwork />
      </Container>
    </section>
  );
}
