"use client";

import {
  forwardRef,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import { Popover as PopoverPrimitive } from "radix-ui";

import { usePortalContainer } from "../../providers/portal-container-provider.js";
import { cn } from "../../utils/cn.js";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverAnchor = PopoverPrimitive.Anchor;
export const PopoverClose = PopoverPrimitive.Close;

export type PopoverProps = ComponentProps<typeof PopoverPrimitive.Root>;
export type PopoverTriggerProps = ComponentProps<typeof PopoverPrimitive.Trigger>;
export type PopoverAnchorProps = ComponentProps<typeof PopoverPrimitive.Anchor>;
export type PopoverCloseProps = ComponentProps<typeof PopoverPrimitive.Close>;

export interface PopoverContentProps
  extends ComponentPropsWithoutRef<typeof PopoverPrimitive.Content> {
  /** Portal target. Defaults to the nearest `PortalContainerProvider`, then `document.body`. */
  container?: HTMLElement | null;
}

/**
 * Floating panel anchored to a trigger. Closes on Escape or outside click and
 * returns focus to the trigger. Rendered in a portal.
 */
export const PopoverContent = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Content>,
  PopoverContentProps
>(function PopoverContent(
  { className, container, align = "center", sideOffset = 6, collisionPadding = 8, ...props },
  ref,
) {
  const contextContainer = usePortalContainer();
  const portalContainer = container ?? contextContainer ?? undefined;

  return (
    <PopoverPrimitive.Portal container={portalContainer}>
      <PopoverPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        role="dialog"
        className={cn("yl-popover__content yl-floating", className)}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
});
