"use client";

import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import { Avatar as AvatarPrimitive } from "radix-ui";

import { cn } from "../../utils/cn.js";

export interface AvatarProps extends ComponentPropsWithoutRef<typeof AvatarPrimitive.Root> {
  /** Avatar diameter. Defaults to `md` (32px). */
  size?: "sm" | "md" | "lg" | "xl";
}

/**
 * Displays a user image with a graceful fallback when loading fails or no
 * image is provided. Compose with `AvatarImage` and `AvatarFallback`.
 */
export const Avatar = forwardRef<ComponentRef<typeof AvatarPrimitive.Root>, AvatarProps>(
  function Avatar({ className, size = "md", ...props }, ref) {
    return (
      <AvatarPrimitive.Root
        ref={ref}
        className={cn("yl-avatar", `yl-avatar--${size}`, className)}
        {...props}
      />
    );
  },
);

export type AvatarImageProps = ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>;

/** The avatar image. Radix waits for it to load before swapping out the fallback. */
export const AvatarImage = forwardRef<ComponentRef<typeof AvatarPrimitive.Image>, AvatarImageProps>(
  function AvatarImage({ className, ...props }, ref) {
    return (
      <AvatarPrimitive.Image
        ref={ref}
        className={cn("yl-avatar__image", className)}
        {...props}
      />
    );
  },
);

export type AvatarFallbackProps = ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>;

/** Initials or an icon shown while loading, when the image fails, or when absent. */
export const AvatarFallback = forwardRef<
  ComponentRef<typeof AvatarPrimitive.Fallback>,
  AvatarFallbackProps
>(function AvatarFallback({ className, ...props }, ref) {
  return (
    <AvatarPrimitive.Fallback
      ref={ref}
      className={cn("yl-avatar__fallback", className)}
      {...props}
    />
  );
});
