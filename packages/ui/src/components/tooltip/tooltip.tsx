"use client";

import {
  forwardRef,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import { Tooltip as TooltipPrimitive } from "radix-ui";

import { usePortalContainer } from "../../providers/portal-container-provider.js";
import { cn } from "../../utils/cn.js";

/**
 * Optional global configuration for tooltips. Wrap your application once and
 * set `delayDuration` (Radix defaults to 700ms; 200–300ms feels responsive).
 */
export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export type TooltipProviderProps = ComponentProps<typeof TooltipPrimitive.Provider>;
export type TooltipProps = ComponentProps<typeof TooltipPrimitive.Root>;
export type TooltipTriggerProps = ComponentProps<typeof TooltipPrimitive.Trigger>;

export interface TooltipContentProps
  extends ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> {
  /** Portal target. Defaults to the nearest `PortalContainerProvider`, then `document.body`. */
  container?: HTMLElement | null;
}

/**
 * Text label shown on hover or keyboard focus. Rendered in a portal with an
 * inverted surface for high contrast in both themes.
 */
export const TooltipContent = forwardRef<
  ComponentRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(function TooltipContent(
  { className, container, sideOffset = 6, collisionPadding = 8, ...props },
  ref,
) {
  const contextContainer = usePortalContainer();
  const portalContainer = container ?? contextContainer ?? undefined;

  return (
    <TooltipPrimitive.Portal container={portalContainer}>
      <TooltipPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn("yl-tooltip yl-floating", className)}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
});
