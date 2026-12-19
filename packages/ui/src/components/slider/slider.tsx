"use client";

import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import { Slider as SliderPrimitive } from "radix-ui";

import { cn } from "../../utils/cn.js";

export interface SliderProps
  extends Omit<ComponentPropsWithoutRef<typeof SliderPrimitive.Root>, "children"> {
  /** Thumb and track size. Defaults to `md`. */
  size?: "sm" | "md";
  /**
   * Accessible labels for each thumb. For range sliders pass e.g.
   * `["Minimum price", "Maximum price"]`. Falls back to `aria-label`.
   */
  thumbLabels?: string[];
}

function getThumbLabel(
  index: number,
  count: number,
  ariaLabel: string | undefined,
  thumbLabels: string[] | undefined,
): string {
  const explicit = thumbLabels?.[index];
  if (explicit) return explicit;
  if (count === 1) return ariaLabel ?? "Value";
  const position = index === 0 ? "minimum" : index === count - 1 ? "maximum" : `${index + 1}`;
  return ariaLabel ? `${ariaLabel} ${position}` : position === "minimum" ? "Minimum" : position === "maximum" ? "Maximum" : `Value ${position}`;
}

/**
 * Slider for selecting one value or a range. Pass an array with two values
 * (and matching `value`/`defaultValue`) for a range slider. Supports keyboard
 * arrows, Home/End and PageUp/PageDown through Radix UI.
 */
export const Slider = forwardRef<ComponentRef<typeof SliderPrimitive.Root>, SliderProps>(
  function Slider(
    { className, size = "md", thumbLabels, value, defaultValue, "aria-label": ariaLabel, ...props },
    ref,
  ) {
    const values = value ?? defaultValue;
    const thumbCount = Math.max(1, values?.length ?? 1);

    return (
      <SliderPrimitive.Root
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        className={cn("yl-slider", `yl-slider--${size}`, className)}
        {...props}
      >
        <SliderPrimitive.Track className="yl-slider__track">
          <SliderPrimitive.Range className="yl-slider__range" />
        </SliderPrimitive.Track>
        {Array.from({ length: thumbCount }, (_, index) => (
          <SliderPrimitive.Thumb
            key={index}
            className="yl-slider__thumb"
            aria-label={getThumbLabel(index, thumbCount, ariaLabel, thumbLabels)}
          />
        ))}
      </SliderPrimitive.Root>
    );
  },
);
