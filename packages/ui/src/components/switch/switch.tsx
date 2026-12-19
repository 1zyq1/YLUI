"use client";

import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import { Switch as SwitchPrimitive } from "radix-ui";

import { cn } from "../../utils/cn.js";

export interface SwitchProps extends ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  /** Track size. Defaults to `md` (36 × 20px). */
  size?: "sm" | "md";
}

/**
 * A toggle switch built on Radix UI. Use it for settings that take effect
 * immediately; use a Checkbox when the user submits a form afterwards.
 */
export const Switch = forwardRef<ComponentRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  function Switch({ className, size = "md", ...props }, ref) {
    return (
      <SwitchPrimitive.Root
        ref={ref}
        className={cn("yl-switch", `yl-switch--${size}`, className)}
        {...props}
      >
        <SwitchPrimitive.Thumb className="yl-switch__thumb" />
      </SwitchPrimitive.Root>
    );
  },
);
