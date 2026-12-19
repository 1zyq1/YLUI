"use client";

import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import { Progress as ProgressPrimitive } from "radix-ui";

import { cn } from "../../utils/cn.js";

export interface ProgressProps
  extends Omit<ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>, "value"> {
  /** Completion between 0 and 100. Omit or pass `null` for an indeterminate bar. */
  value?: number | null;
  /** Bar thickness. Defaults to `md` (6px). */
  size?: "sm" | "md";
}

/**
 * Displays progress toward a goal. Provide `aria-label` or `aria-labelledby`
 * to describe the task; when `value` is omitted the bar animates as indeterminate.
 */
export const Progress = forwardRef<ComponentRef<typeof ProgressPrimitive.Root>, ProgressProps>(
  function Progress({ className, value, size = "md", ...props }, ref) {
    const normalizedValue =
      value === null || value === undefined ? null : Math.min(100, Math.max(0, value));

    return (
      <ProgressPrimitive.Root
        ref={ref}
        value={normalizedValue}
        className={cn("yl-progress", `yl-progress--${size}`, className)}
        {...props}
      >
        <ProgressPrimitive.Indicator
          className="yl-progress__indicator"
          style={
            normalizedValue === null
              ? undefined
              : { transform: `translateX(-${100 - normalizedValue}%)` }
          }
        />
      </ProgressPrimitive.Root>
    );
  },
);
