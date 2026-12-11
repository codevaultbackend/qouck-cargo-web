import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "outline"
  | "light"
  | "soft";

export type ButtonSize =
  | "sm"
  | "default"
  | "lg"
  | "hero";

interface ButtonProps
  extends ComponentPropsWithoutRef<"a"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variants: Record<ButtonVariant, string> = {
  primary: `
    border border-black
    bg-black
    !text-white
    hover:border-text-secondary
    hover:bg-text-secondary
  `,

  outline: `
    border border-black
    bg-transparent
    text-black
    hover:bg-black
    hover:text-white
  `,

  light: `
    border border-stroke
    bg-white
    text-black
    hover:bg-off-white
  `,

  soft: `
    border border-transparent
    bg-off-white
    text-black
    hover:bg-stroke
  `,
};

const sizes: Record<ButtonSize, string> = {
  sm: `
    min-h-11
    px-4 py-2
    text-body-small
    font-medium
  `,

  default: `
    min-h-11
    px-5 py-3
    text-cta
    font-medium
  `,

  lg: `
    min-h-12
    px-6 py-3
    text-cta
    font-medium
  `,

  hero: `
    min-h-hero-button
    px-hero-button-padding
    py-3
    text-q-cta
  `,
};

export default function Button({
  variant = "primary",
  size = "default",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      {...props}
      className={cn(
        `
          inline-flex
          shrink-0
          items-center
          justify-center
          gap-2.5
          whitespace-nowrap
          rounded-pill
          font-sans
          text-center
          transition-colors
          duration-200
          ease-smooth
          focus-visible:outline-2
          focus-visible:outline-offset-4
          motion-reduce:transition-none
        `,
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </a>
  );
}