import Image from "next/image";
import { Download, ChevronRight } from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import HeroArtwork from "./HeroArtwork";

const actionClassName = `
  min-h-11
  max-w-full
  shrink-0
  justify-center
  whitespace-nowrap
  font-urbanist
  font-semibold

  max-sm:px-3
  max-sm:text-body-small

  max-[359px]:w-full

  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-black
  focus-visible:ring-offset-4
`;

const parcelAnimationStyles = `
  @keyframes quickcargo-parcel-drop {
    0% {
      opacity: 0;
      transform:
        translate3d(0, -110vh, 0)
        rotate(-24deg)
        scale(0.96);
    }

    8% {
      opacity: 1;
    }

    46% {
      opacity: 1;
      transform:
        translate3d(0, 0.035em, 0)
        rotate(7deg)
        scale(1.025, 0.975);

      animation-timing-function:
        cubic-bezier(0.16, 1, 0.3, 1);
    }

    60% {
      transform:
        translate3d(0, -0.12em, 0)
        rotate(-8deg)
        scale(0.99, 1.01);

      animation-timing-function:
        cubic-bezier(0.55, 0, 1, 0.45);
    }

    73% {
      transform:
        translate3d(0, 0, 0)
        rotate(4deg)
        scale(1);

      animation-timing-function: ease-out;
    }

    84% {
      transform:
        translate3d(0, -0.025em, 0)
        rotate(-2.5deg)
        scale(1);
    }

    93% {
      transform:
        translate3d(0, 0, 0)
        rotate(1deg)
        scale(1);
    }

    100% {
      opacity: 1;
      transform:
        translate3d(0, 0, 0)
        rotate(0deg)
        scale(1);
    }
  }

  #hero .quickcargo-parcel-entrance {
    display: block;
    width: 100%;
    height: 100%;

    transform-origin: 50% 75%;

    animation-name: quickcargo-parcel-drop;
    animation-duration: 1450ms;
    animation-delay: 120ms;
    animation-timing-function:
      cubic-bezier(0.55, 0, 0.85, 0.6);
    animation-iteration-count: 1;
    animation-fill-mode: backwards;

    backface-visibility: hidden;
  }

  @media (max-width: 767px) {
    #hero .quickcargo-parcel-entrance {
      animation-duration: 1250ms;
      animation-delay: 80ms;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    #hero .quickcargo-parcel-entrance {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
`;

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
      {/* Independent parcel animation */}
      <style>{parcelAnimationStyles}</style>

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
        {/* Static hero content */}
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
            [container-type:inline-size]

            pt-[calc(var(--navbar-height,72px)_+_24px)]
            sm:pt-[calc(var(--navbar-height,72px)_+_32px)]
            md:pt-[calc(var(--navbar-height,72px)_+_40px)]

            lg:col-start-1
            lg:row-start-1
            lg:w-[min(var(--hero-content-width,66%),63%)]
            lg:pt-[var(--hero-fluid-content-top)]
            lg:pb-8
            lg:text-left
          "
        >
          {/* Main hero heading */}
          <h1
            id="hero-title"
            aria-label="Ship Smarter. Deliver Faster."
            className="
              relative
              isolate

              m-0
              w-full
              min-w-0
              max-w-full

              font-urbanist
              font-semibold
              text-black

              text-[length:min(10.8vw,12.5cqw,76px)]
              leading-[1.02]
              tracking-[-0.045em]

              lg:text-[length:min(var(--hero-fluid-display),14cqw)]
              lg:leading-[1.02]
              lg:tracking-[-0.055em]

              [--hero-parcel-size:1.45em]
              [--hero-parcel-slot:0.64em]
              [--hero-parcel-position:46%]
              [--hero-parcel-shift:0em]

              sm:[--hero-parcel-size:1.55em]
              sm:[--hero-parcel-slot:0.68em]

              lg:[--hero-parcel-size:1.85em]
              lg:[--hero-parcel-slot:0.72em]
              lg:[--hero-parcel-position:44%]
              lg:[--hero-parcel-shift:0.015em]
            "
          >
            {/* First heading line */}
            <span
              aria-hidden="true"
              className="
                relative
                mx-auto

                flex
                w-fit
                max-w-full
                items-center
                justify-center
                whitespace-nowrap

                lg:mx-0
                lg:justify-start
              "
            >
              <span
                className="
                  relative
                  block
                  shrink-0
                "
              >
                Ship
              </span>

              {/* Decorative parcel slot */}
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  relative
                  z-30

                  block
                  h-[1em]
                  w-[var(--hero-parcel-slot)]
                  shrink-0

                  select-none
                "
              >
                {/* Static positioning layer */}
                <span
                  className="
                    pointer-events-none
                    absolute
                    z-30

                    top-[var(--hero-parcel-position)]
                    left-[calc(50%_+_var(--hero-parcel-shift))]

                    block
                    size-[var(--hero-parcel-size)]
                    max-w-none

                    -translate-x-1/2
                    -translate-y-1/2

                    select-none
                  "
                >
                  {/* Independent animated layer */}
                  <span
                    className="
                      quickcargo-parcel-entrance
                      pointer-events-none
                      select-none
                    "
                  >
                    <Image
                      src="/images/landing/herobox.png"
                      alt=""
                      width={240}
                      height={240}
                      loading="eager"
                      draggable={false}
                      sizes="
                        (max-width: 479px) 80px,
                        (max-width: 767px) 120px,
                        (max-width: 1023px) 140px,
                        (max-width: 1535px) 220px,
                        300px
                      "
                      className="
                        pointer-events-none
                        block
                        size-full
                        max-w-none
                        select-none
                        object-contain
                      "
                    />
                  </span>
                </span>
              </span>

              <span
                className="
                  relative
                  block
                  shrink-0
                "
              >
                Smarter
              </span>
            </span>

            {/* Second heading line */}
            <span
              aria-hidden="true"
              className="
                relative
                block
                w-full
                min-w-0

                text-balance
                lg:whitespace-nowrap
              "
            >
              Deliver Faster
            </span>
          </h1>

          {/* Hero description */}
          <p
            className="
              mx-auto
              mb-0
              mt-4

              w-full
              min-w-0
              max-w-[34rem]

              font-urbanist
              text-body-small
              font-normal
              leading-[1.5]
              tracking-[-0.015em]
              text-text-secondary

              sm:mt-5
              sm:max-w-[38rem]
              sm:text-body

              md:max-w-[42rem]

              lg:mx-0
              lg:mt-[clamp(16px,1.4vw,28px)]
              lg:flex
              lg:max-w-full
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

          {/* Hero actions */}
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
              gap-3

              max-[359px]:max-w-[280px]
              max-[359px]:flex-col
              max-[359px]:items-stretch

              sm:mt-6

              lg:mx-0
              lg:mt-[clamp(24px,2.2vw,40px)]
              lg:max-w-none
              lg:justify-start
              lg:gap-[clamp(16px,1.4vw,28px)]
            "
          >
            <Button
              href="#download"
              variant="soft"
              size="hero"
              className={actionClassName}
            >
              Download Now

              <Download
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
                className="shrink-0 max-sm:size-4"
              />
            </Button>

            <Button
              href="#how-it-works"
              variant="outline"
              size="hero"
              className={actionClassName}
            >
              See how it works

              <ChevronRight
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
                className="shrink-0 max-sm:size-4"
              />
            </Button>
          </div>
        </div>

        {/* Original crane animation — unchanged */}
        <HeroArtwork />
      </Container>
    </section>
  );
}