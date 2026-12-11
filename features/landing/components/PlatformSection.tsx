import Container from "@/components/ui/Container";

import PlatformCard, {
  type PlatformCardData,
} from "./PlatformCard";

const platforms = [
  {
    id: "ship-cargo",
    label: "Book · Rent · Share",
    title: "Your cargo, your way.",

    description:
      "Book a truck for your shipment, rent a vehicle, or share available cargo space. Find the right way to move your goods.",

    action: "Ship Cargo",
    href: "#download",

    poster: "/images/landing/winged-parce.png",
    animation: "/images/landing/winged-parce.gif",

    artworkAlt: "Cargo parcel with wings",
    variant: "parcel",
  },
  {
    id: "start-earning",
    label: "Drivers · Agencies · Fleets",
    title: "Your truck, Your business.",

    description:
      "List your truck, create delivery routes, and find cargo bookings. Manage your journeys or your entire fleet, all in one place.",

    action: "Start Earning",
    href: "#download",

    poster: "/images/landing/platform-truck.png",
    animation: "/images/landing/platform-truck.gif",

    artworkAlt: "White cargo delivery truck",
    variant: "truck",
  },
] as const satisfies readonly PlatformCardData[];

export default function PlatformSection() {
  return (
    <section
      id="platform"
      aria-labelledby="platform-title"
      className="
        section-spacing
        relative
        w-full
        min-w-0
        bg-white

        mt-10!
        sm:mt-12!
        md:mt-16!
        lg:mt-[80px]!
      "
    >
      <Container
        variant="hero"
        className="min-w-0"
      >
        {/* Section heading */}

        <h2
          id="platform-title"
          className="
            mb-6
            w-full
            min-w-0

            font-sans
            font-semibold
            text-black

            text-[clamp(28px,7.5vw,36px)]
            leading-[1.2]
            tracking-normal

            sm:mb-8
            sm:text-[40px]

            md:mb-10
            md:text-[44px]

            lg:mb-(--platform-heading-gap)
            lg:text-[length:var(--platform-heading-size)]
          "
        >
          <span className="block">
            One platform.
          </span>

          <span className="block">
            Every cargo need.
          </span>
        </h2>

        {/* Responsive platform cards */}

        <div
          className="
            grid
            w-full
            min-w-0
            grid-cols-[minmax(0,1fr)]
            items-stretch

            gap-4
            sm:gap-5

            md:grid-cols-[repeat(2,minmax(0,1fr))]
            md:gap-5

            lg:gap-(--platform-card-gap)
          "
        >
          {platforms.map((item) => (
            <PlatformCard
              key={item.id}
              item={item}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}