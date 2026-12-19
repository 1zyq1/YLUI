"use client";

import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";

import { cn } from "../../utils/cn.js";

export type RadioGroupProps = ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>;

/**
 * Groups a set of mutually exclusive radio options. Supports controlled
 * (`value` / `onValueChange`), uncontrolled (`defaultValue`) and `orientation`.
 */
export const RadioGroup = forwardRef<ComponentRef<typeof RadioGroupPrimitive.Root>, RadioGroupProps>(
  function RadioGroup({ className, ...props }, ref) {
    return (
      <RadioGroupPrimitive.Root ref={ref} className={cn("yl-radio-group", className)} {...props} />
    );
  },
);

export type RadioGroupItemProps = ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>;

/** A single radio option. Always render it inside a `<RadioGroup>`. */
export const RadioGroupItem = forwardRef<
  ComponentRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(function RadioGroupItem({ className, ...props }, ref) {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn("yl-radio", className)}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="yl-radio__indicator" />
    </RadioGroupPrimitive.Item>
  );
});
