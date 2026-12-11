import Link from "next/link";
import { Package } from "lucide-react";

import Container from "@/components/ui/Container";
import CopyrightYear from "@/components/ui/CopyrightYear";

/* =========================================================
   FOOTER NAVIGATION
========================================================= */

const footerLinks = [
  {
    label: "Privacy",
    href: "/privacy",
  },
  {
    label: "Terms",
    href: "/terms",
  },
  {
    label: "Contact",
    href: "/contact",
  },
] as const;

/* =========================================================
   FOOTER
========================================================= */

export default function Footer() {
  return (
    <footer
      className="
        relative
        w-full
        min-w-0

        mt-12
        py-6

        bg-white
        font-sans
        text-black

        sm:mt-16
        sm:py-8

        md:mt-20

        lg:mt-28
        lg:py-8
      "
    >
      <Container
        className="
          grid
          w-full
          min-w-0

          grid-cols-[minmax(0,1fr)]

          items-center
          justify-items-center

          gap-y-4

          sm:gap-y-5

          md:grid-cols-[repeat(2,minmax(0,1fr))]
          md:gap-x-6
          md:gap-y-4

          lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)]
          lg:gap-x-6
          lg:gap-y-0

          xl:gap-x-8
        "
      >
        {/* =========================================
            BRAND LOGO
        ========================================== */}

        <Link
          href="/"
          aria-label="Quick Cargo home"
          className="
            group

            inline-flex
            min-h-11
            min-w-0
            max-w-full

            items-center
            justify-center

            gap-2.5

            rounded-lg

            text-black

            md:col-start-1
            md:row-start-1
            md:justify-self-start

            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-black
          "
        >
          {/* Brand icon */}

          <span
            aria-hidden="true"
            className="
              flex
              size-9
              shrink-0

              items-center
              justify-center

              rounded-lg
              bg-black
              text-white

              transition-colors
              duration-200

              group-hover:bg-black/80

              motion-reduce:transition-none
            "
          >
            <Package
              size={18}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>

          {/* Brand name */}

          <span
            className="
              min-w-0

              font-sans
              font-semibold

              text-sm
              leading-[1.3]
              tracking-normal

              wrap-break-word

              sm:text-[15px]
              lg:text-body-small
            "
          >
            Quick Cargo
          </span>
        </Link>

        {/* =========================================
            COPYRIGHT

            Mobile:
            Centered below navigation.

            Tablet:
            Independent full-width second row.

            Desktop:
            Centered between brand and navigation.
        ========================================== */}

        <p
          className="
            order-3

            m-0
            w-full
            min-w-0

            max-w-[42ch]

            text-center
            font-normal

            text-[13px]
            leading-[1.6]

            text-text-secondary

            whitespace-normal
            wrap-break-word

            sm:text-sm

            md:col-span-2
            md:row-start-2

            lg:order-none
            lg:col-span-1
            lg:col-start-2
            lg:row-start-1

            lg:max-w-none
            lg:text-body-small
          "
        >
          © <CopyrightYear /> Quick Cargo.
          {" "}
          Logistics made lighter.
        </p>

        {/* =========================================
            FOOTER NAVIGATION
        ========================================== */}

        <nav
          aria-label="Footer navigation"
          className="
            order-2

            w-full
            min-w-0

            md:col-start-2
            md:row-start-1

            lg:order-none
            lg:col-start-3
            lg:row-start-1
          "
        >
          <ul
            className="
              m-0
              flex
              w-full
              min-w-0

              list-none
              flex-wrap

              items-center
              justify-center

              gap-x-4
              gap-y-1

              p-0

              sm:gap-x-5

              md:justify-end

              lg:gap-x-3

              xl:gap-x-5
            "
          >
            {footerLinks.map((link) => (
              <li
                key={link.href}
                className="min-w-0"
              >
                <Link
                  href={link.href}
                  className="
                    inline-flex

                    min-h-11
                    min-w-11

                    items-center
                    justify-center

                    rounded-sm

                    px-1

                    font-sans
                    font-normal

                    text-sm
                    leading-[1.4]
                    text-black

                    underline-offset-4

                    transition-colors
                    duration-200

                    hover:text-text-secondary
                    hover:underline

                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-black

                    motion-reduce:transition-none

                    lg:text-body-small
                  "
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}