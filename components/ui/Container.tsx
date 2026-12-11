
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type ContainerVariant = "default" | "hero";

interface ContainerProps
  extends ComponentPropsWithoutRef<"div"> {
  variant?: ContainerVariant;
}

const variants: Record<ContainerVariant, string> = {
  default: "page-container",

  hero: `
    mx-auto
    w-full
    max-w-[var(--hero-layout-width)]
    px-[var(--hero-layout-gutter)]
  `,
};

export default function Container({
  variant = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      {...props}
      className={cn(
        variants[variant],
        className
      )}
    >
      {children}
    </div>
  );
}
