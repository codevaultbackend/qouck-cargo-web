"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

import { faqs } from "../data/landing.data";

/* =========================================================
   TYPES
========================================================= */

interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
  sectionId: string;
  isOpen: boolean;
  onToggle: (index: number) => void;
}

/* =========================================================
   FAQ ITEM

   - Responsive question alignment
   - Accessible accordion controls
   - Dynamic answer height
   - Reduced-motion support
   - No external animation dependencies
========================================================= */

function FAQItem({
  question,
  answer,
  index,
  sectionId,
  isOpen,
  onToggle,
}: FAQItemProps) {
  const questionId = `${sectionId}-question-${index}`;
  const answerId = `${sectionId}-answer-${index}`;

  const questionNumber = String(index + 1).padStart(2, "0");

  return (
    <div
      className="
        w-full
        min-w-0
        border-b
        border-stroke
      "
    >
      {/* =========================================
          QUESTION BUTTON
      ========================================== */}

      <h3 className="m-0 min-w-0">
        <button
          id={questionId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={() => onToggle(index)}
          className={cn(
            `
              group
              relative

              grid
              w-full
              min-w-0
              min-h-11

              grid-cols-[var(--faq-number-width)_minmax(0,1fr)_var(--faq-icon-width)]

              items-start
              gap-x-[var(--faq-column-gap)]

              cursor-pointer
              touch-manipulation

              bg-transparent

              py-[var(--faq-question-padding)]

              text-left
              font-sans
              font-medium
              text-black

              text-[length:var(--faq-question-size)]
              leading-[1.4]

              transition-colors
              duration-200

              hover:text-text-secondary

              focus-visible:rounded-sm
              focus-visible:outline-2
              focus-visible:-outline-offset-2
              focus-visible:outline-black

              motion-reduce:transition-none
            `,

            /* Preserve desktop first-row alignment */

            index === 0 &&
              "lg:pt-0"
          )}
        >
          {/* =====================================
              QUESTION NUMBER

              Dedicated column keeps multiline
              questions consistently aligned.
          ====================================== */}

          <span
            aria-hidden="true"
            className="
              block
              min-w-0
              whitespace-nowrap
              tabular-nums
            "
          >
            {questionNumber}.
          </span>

          {/* =====================================
              QUESTION TEXT
          ====================================== */}

          <span
            className="
              block
              w-full
              min-w-0

              whitespace-normal
              wrap-anywhere
            "
          >
            {question}
          </span>

          {/* =====================================
              ANIMATED PLUS / CROSS ICON
          ====================================== */}

          <span
            aria-hidden="true"
            className="
              flex
              h-[1.4em]
              w-full

              shrink-0
              items-center
              justify-center

              self-start
            "
          >
            <Plus
              strokeWidth={1.8}
              className={cn(
                `
                  size-[var(--faq-icon-size)]

                  shrink-0
                  text-black

                  transition-transform
                  duration-300
                  ease-[cubic-bezier(0.22,1,0.36,1)]

                  motion-reduce:transition-none
                `,

                isOpen
                  ? "rotate-45"
                  : "rotate-0"
              )}
            />
          </span>
        </button>
      </h3>

      {/* =========================================
          ANIMATED ANSWER PANEL

          CSS grid animation supports dynamic
          answer heights without measurements.

          Closed content is excluded from
          keyboard and screen-reader navigation.
      ========================================== */}

      <div
        id={answerId}
        role={faqs.length <= 6 ? "region" : undefined}
        aria-labelledby={
          faqs.length <= 6 ? questionId : undefined
        }
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={cn(
          `
            grid
            w-full
            min-w-0

            transition-[grid-template-rows,opacity]
            duration-[350ms]
            ease-[cubic-bezier(0.22,1,0.36,1)]

            motion-reduce:transition-none
          `,

          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        )}
      >
        {/* =====================================
            COLLAPSIBLE OVERFLOW WRAPPER

            Keep padding inside this wrapper
            so closed panels collapse fully.
        ====================================== */}

        <div
          className="
            min-h-0
            min-w-0
            overflow-hidden
          "
        >
          <div
            className="
              grid
              w-full
              min-w-0

              grid-cols-[var(--faq-number-width)_minmax(0,1fr)_var(--faq-icon-width)]

              gap-x-[var(--faq-column-gap)]
            "
          >
            <p
              className="
                body-copy

                col-start-2
                m-0

                w-full
                min-w-0

                whitespace-normal
                wrap-anywhere

                pb-[var(--faq-answer-padding)]

                font-sans
                font-normal

                text-[length:var(--faq-answer-size)]
                leading-[1.6]

                text-text-secondary

                lg:leading-[1.5]
              "
            >
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FAQ SECTION
========================================================= */

export default function FAQSection() {
  const sectionId = useId();

  const headingId = `${sectionId}-heading`;

  const [active, setActive] = useState<number | null>(
    faqs.length > 0 ? 0 : null
  );

  /* =======================================================
     ACCORDION HANDLER

     Only one FAQ can remain open.
     Clicking the active question closes it.
  ======================================================== */

  const toggleFAQ = (index: number) => {
    setActive((previous) =>
      previous === index ? null : index
    );
  };

  /* =======================================================
     EMPTY DATA PROTECTION
  ======================================================== */

  if (faqs.length === 0) {
    return null;
  }

  return (
    <section
      id="faqs"
      aria-labelledby={headingId}
      className={cn(
        "section-spacing",

        "relative",
        "w-full min-w-0",

        "bg-white font-sans",

        "scroll-mt-[calc(var(--navbar-height,80px)_+_24px)]",

        /* =====================================
           EXTRA-SMALL MOBILE
           320px - 359px
        ====================================== */

        "[--faq-question-size:15px]",
        "[--faq-answer-size:14px]",

        "[--faq-number-width:1.8em]",
        "[--faq-icon-width:22px]",
        "[--faq-icon-size:18px]",

        "[--faq-column-gap:8px]",

        "[--faq-question-padding:16px]",
        "[--faq-answer-padding:18px]",

        /* =====================================
           STANDARD MOBILE
           360px - 639px
        ====================================== */

        "min-[360px]:[--faq-question-size:16px]",

        "min-[360px]:[--faq-icon-width:24px]",
        "min-[360px]:[--faq-icon-size:20px]",

        "min-[360px]:[--faq-column-gap:10px]",

        /* =====================================
           LARGE MOBILE
           640px - 767px
        ====================================== */

        "sm:[--faq-question-size:17px]",
        "sm:[--faq-answer-size:15px]",

        "sm:[--faq-icon-width:28px]",
        "sm:[--faq-icon-size:22px]",

        "sm:[--faq-column-gap:12px]",

        "sm:[--faq-question-padding:20px]",
        "sm:[--faq-answer-padding:22px]",

        /* =====================================
           TABLET
           768px - 1023px
        ====================================== */

        "md:[--faq-question-size:18px]",
        "md:[--faq-answer-size:16px]",

        "md:[--faq-icon-width:30px]",
        "md:[--faq-icon-size:24px]",

        "md:[--faq-column-gap:14px]",

        "md:[--faq-question-padding:22px]",
        "md:[--faq-answer-padding:24px]",

        /* =====================================
           LAPTOP / COMPACT DESKTOP
           1024px - 1279px
        ====================================== */

        "lg:[--faq-question-size:18px]",

        "lg:[--faq-answer-size:var(--text-body,16px)]",

        "lg:[--faq-column-gap:12px]",

        "lg:[--faq-question-padding:24px]",
        "lg:[--faq-answer-padding:28px]",

        /* =====================================
           ORIGINAL FIGMA DESKTOP
           1280px+
        ====================================== */

        "xl:[--faq-question-size:var(--text-h4,24px)]",

        "xl:[--faq-answer-size:var(--text-body,16px)]",

        "xl:[--faq-icon-width:32px]",
        "xl:[--faq-icon-size:28px]",

        "xl:[--faq-column-gap:14px]",

        "xl:[--faq-question-padding:28px]",
        "xl:[--faq-answer-padding:32px]"
      )}
    >
      <Container
        className={cn(
          "grid",
          "w-full min-w-0",

          "grid-cols-[minmax(0,1fr)]",

          "items-start",

          /* Mobile spacing */

          "gap-y-6",

          /* Large mobile */

          "sm:gap-y-8",

          /* Tablet */

          "md:gap-y-10",

          /* Compact desktop */

          "lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1fr)]",

          "lg:gap-x-8",
          "lg:gap-y-0",

          /* Original desktop proportions */

          "xl:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]",

          "xl:gap-x-[clamp(32px,4vw,80px)]"
        )}
      >
        {/* =====================================
            SECTION INTRODUCTION
        ====================================== */}

        <header
          className="
            w-full
            min-w-0
            self-start
          "
        >
          {/* Section heading */}

          <h2
            id={headingId}
            className={cn(
              "section-heading",

              "m-0",
              "w-full min-w-0",

              "font-sans font-semibold",

              "leading-[1.2]",
              "tracking-normal",

              "text-left text-black",

              "wrap-break-word",

              /* Mobile */

              "text-[clamp(28px,7.5vw,34px)]",

              /* Large mobile */

              "sm:text-[36px]",

              /* Tablet */

              "md:text-[44px]",

              /* Compact desktop */

              "lg:text-[clamp(32px,3.4vw,44px)]",

              /* Original desktop typography */

              "xl:text-[length:var(--platform-heading-size,48px)]"
            )}
          >
            <span className="lg:block">
              Frequently
            </span>

            {" "}

            <span className="lg:block">
              asked questions
            </span>
          </h2>

          {/* Section description */}

          <p
            className={cn(
              "body-copy",

              "mb-0",
              "mt-3",

              "w-full min-w-0",
              "max-w-[38ch]",

              "font-sans font-normal",

              "text-sm",
              "leading-[1.6]",

              "text-text-secondary",

              "wrap-break-word",

              /* Large mobile */

              "sm:mt-4",
              "sm:text-[15px]",

              /* Tablet */

              "md:mt-5",
              "md:text-base",

              /* Desktop */

              "lg:mt-6",
              "lg:text-body",
              "lg:leading-[1.5]"
            )}
          >
            Everything you might want to know
            before getting started
          </p>
        </header>

        {/* =====================================
            FAQ ACCORDION
        ====================================== */}

        <div
          className="
            w-full
            min-w-0

            self-start
          "
        >
          {faqs.map((item, index) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              index={index}
              sectionId={sectionId}
              isOpen={active === index}
              onToggle={toggleFAQ}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}