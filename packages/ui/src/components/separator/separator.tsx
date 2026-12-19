"use client";

import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import { Separator as SeparatorPrimitive } from "radix-ui";

import { cn } from "../../utils/cn.js";

export type SeparatorProps = ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>;

/**
 * Visually divides content. Purely decorative by default (`decorative={true}`),
 * which hides it from assistive technology. Set `decorative={false}` when the
 * separator conveys a meaningful grouping.
 */
export const Separator = forwardRef<ComponentRef<typeof SeparatorPrimitive.Root>, SeparatorProps>(
  function Separator({ className, orientation = "horizontal", decorative = true, ...props }, ref) {
    return (
      <SeparatorPrimitive.Root
        ref={ref}
        orientation={orientation}
        decorative={decorative}
        className={cn("yl-separator", className)}
        {...props}
      />
    );
  },
);
