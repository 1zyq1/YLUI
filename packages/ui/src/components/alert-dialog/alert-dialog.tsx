"use client";

import {
  forwardRef,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type HTMLAttributes,
} from "react";
import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import type { VariantProps } from "class-variance-authority";

import { usePortalContainer } from "../../providers/portal-container-provider.js";
import { cn } from "../../utils/cn.js";
import { buttonVariants } from "../button/button.js";

export const AlertDialog = AlertDialogPrimitive.Root;
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
export const AlertDialogPortal = AlertDialogPrimitive.Portal;

export type AlertDialogProps = ComponentProps<typeof AlertDialogPrimitive.Root>;
export type AlertDialogTriggerProps = ComponentProps<typeof AlertDialogPrimitive.Trigger>;

export type AlertDialogOverlayProps = ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Overlay
>;

/** Dimmed backdrop rendered behind the alert dialog. */
export const AlertDialogOverlay = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Overlay>,
  AlertDialogOverlayProps
>(function AlertDialogOverlay({ className, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Overlay ref={ref} className={cn("yl-overlay", className)} {...props} />
  );
});

export interface AlertDialogContentProps
  extends ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content> {
  /** Portal target. Defaults to the nearest `PortalContainerProvider`, then `document.body`. */
  container?: HTMLElement | null;
}

/**
 * Confirmation dialog content. Unlike `Dialog`, it cannot be dismissed by
 * clicking the overlay; the user must choose an action or press Escape.
 */
export const AlertDialogContent = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Content>,
  AlertDialogContentProps
>(function AlertDialogContent({ className, container, ...props }, ref) {
  const contextContainer = usePortalContainer();
  const portalContainer = container ?? contextContainer ?? undefined;

  return (
    <AlertDialogPrimitive.Portal container={portalContainer}>
      <AlertDialogPrimitive.Overlay className="yl-overlay" />
      <AlertDialogPrimitive.Content
        ref={ref}
        className={cn("yl-dialog__content yl-alert-dialog__content", className)}
        {...props}
      />
    </AlertDialogPrimitive.Portal>
  );
});

export function AlertDialogHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("yl-dialog__header", className)} {...props} />;
}

export function AlertDialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("yl-dialog__footer", className)} {...props} />;
}

export const AlertDialogTitle = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Title>,
  ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
>(function AlertDialogTitle({ className, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Title
      ref={ref}
      className={cn("yl-dialog__title", className)}
      {...props}
    />
  );
});

export const AlertDialogDescription = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Description>,
  ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(function AlertDialogDescription({ className, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Description
      ref={ref}
      className={cn("yl-dialog__description", className)}
      {...props}
    />
  );
});

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;

export interface AlertDialogActionProps
  extends Omit<ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>, "asChild"> {
  /** Button style. Defaults to `"destructive"`. */
  variant?: ButtonVariant;
  /** Render the child element with alert-dialog action behavior. */
  asChild?: boolean;
}

/** Primary confirmation button. Styled as a button by default, or wrap your own with `asChild`. */
export const AlertDialogAction = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Action>,
  AlertDialogActionProps
>(function AlertDialogAction({ className, variant = "destructive", asChild, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Action
      ref={ref}
      asChild={asChild}
      className={cn(!asChild && buttonVariants({ variant }), className)}
      {...props}
    />
  );
});

export interface AlertDialogCancelProps
  extends Omit<ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>, "asChild"> {
  /** Button style. Defaults to `"outline"`. */
  variant?: ButtonVariant;
  /** Render the child element with alert-dialog cancel behavior. */
  asChild?: boolean;
}

/** Dismisses the alert dialog. Receives initial focus when the dialog opens. */
export const AlertDialogCancel = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Cancel>,
  AlertDialogCancelProps
>(function AlertDialogCancel({ className, variant = "outline", asChild, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Cancel
      ref={ref}
      asChild={asChild}
      className={cn(!asChild && buttonVariants({ variant }), className)}
      {...props}
    />
  );
});
