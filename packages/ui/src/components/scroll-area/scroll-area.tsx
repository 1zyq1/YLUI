"use client";

import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import { ScrollArea as ScrollAreaPrimitive } from "radix-ui";

import { cn } from "../../utils/cn.js";

export interface ScrollAreaProps
  extends ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root> {
  /** Which scrollbars to render. Defaults to `"vertical"`. */
  orientation?: "vertical" | "horizontal" | "both";
}

/**
 * Custom-styled scroll container with native scrolling and cross-browser
 * scrollbars. Give the root a height or max-height and width as needed.
 */
export const ScrollArea = forwardRef<ComponentRef<typeof ScrollAreaPrimitive.Root>, ScrollAreaProps>(
  function ScrollArea({ className, children, orientation = "vertical", ...props }, ref) {
    const showVertical = orientation === "vertical" || orientation === "both";
    const showHorizontal = orientation === "horizontal" || orientation === "both";

    return (
      <ScrollAreaPrimitive.Root
        ref={ref}
        className={cn("yl-scroll-area", className)}
        {...props}
      >
        <ScrollAreaPrimitive.Viewport className="yl-scroll-area__viewport">
          {children}
        </ScrollAreaPrimitive.Viewport>
        {showVertical ? (
          <ScrollAreaPrimitive.Scrollbar
            orientation="vertical"
            className="yl-scroll-area__scrollbar yl-scroll-area__scrollbar--vertical"
          >
            <ScrollAreaPrimitive.Thumb className="yl-scroll-area__thumb" />
          </ScrollAreaPrimitive.Scrollbar>
        ) : null}
        {showHorizontal ? (
          <ScrollAreaPrimitive.Scrollbar
            orientation="horizontal"
            className="yl-scroll-area__scrollbar yl-scroll-area__scrollbar--horizontal"
          >
            <ScrollAreaPrimitive.Thumb className="yl-scroll-area__thumb" />
          </ScrollAreaPrimitive.Scrollbar>
        ) : null}
        {showVertical && showHorizontal ? (
          <ScrollAreaPrimitive.Corner className="yl-scroll-area__corner" />
        ) : null}
      </ScrollAreaPrimitive.Root>
    );
  },
);
