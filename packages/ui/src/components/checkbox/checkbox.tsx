"use client";

import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { Check, Minus } from "lucide-react";

import { cn } from "../../utils/cn.js";

export interface CheckboxProps
  extends ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  /** Mark the checkbox as invalid for assistive technology and styling. */
  invalid?: boolean;
}

/**
 * A tri-state checkbox built on Radix UI. Supports `checked`,
 * `defaultChecked`, `onCheckedChange` and the `"indeterminate"` state.
 *
 * Pair it with a `<Label htmlFor="...">` for an accessible name.
 */
export const Checkbox = forwardRef<ComponentRef<typeof CheckboxPrimitive.Root>, CheckboxProps>(
  function Checkbox({ className, invalid = false, "aria-invalid": ariaInvalid, ...props }, ref) {
    return (
      <CheckboxPrimitive.Root
        ref={ref}
        className={cn("yl-checkbox", className)}
        {...props}
        aria-invalid={invalid ? true : ariaInvalid}
      >
        <CheckboxPrimitive.Indicator className="yl-checkbox__indicator">
          <Check className="yl-checkbox__icon yl-checkbox__icon--check" strokeWidth={3} />
          <Minus className="yl-checkbox__icon yl-checkbox__icon--minus" strokeWidth={3} />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );
  },
);
