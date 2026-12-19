"use client";

import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";
import { ChevronDown } from "lucide-react";

import { cn } from "../../utils/cn.js";

export type NavigationMenuProps = ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>;

/**
 * Accessible site or application navigation with animated flyout panels.
 * Arrow keys, Home/End and Escape are handled by Radix UI.
 */
export const NavigationMenu = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Root>,
  NavigationMenuProps
>(function NavigationMenu({ className, children, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Root
      ref={ref}
      className={cn("yl-navigation-menu", className)}
      {...props}
    >
      {children}
      <div className="yl-navigation-menu__viewport-positioner">
        <NavigationMenuPrimitive.Viewport className="yl-navigation-menu__viewport" />
      </div>
    </NavigationMenuPrimitive.Root>
  );
});

export type NavigationMenuListProps = ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.List
>;

export const NavigationMenuList = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.List>,
  NavigationMenuListProps
>(function NavigationMenuList({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.List
      ref={ref}
      className={cn("yl-navigation-menu__list", className)}
      {...props}
    />
  );
});

export type NavigationMenuItemProps = ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Item
>;

export const NavigationMenuItem = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Item>,
  NavigationMenuItemProps
>(function NavigationMenuItem({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Item
      ref={ref}
      className={cn("yl-navigation-menu__item", className)}
      {...props}
    />
  );
});

export type NavigationMenuTriggerProps = ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Trigger
>;

/** Button that opens a flyout panel containing `NavigationMenuContent`. */
export const NavigationMenuTrigger = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Trigger>,
  NavigationMenuTriggerProps
>(function NavigationMenuTrigger({ className, children, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Trigger
      ref={ref}
      className={cn("yl-navigation-menu__trigger", className)}
      {...props}
    >
      {children}
      <ChevronDown className="yl-navigation-menu__chevron" aria-hidden="true" />
    </NavigationMenuPrimitive.Trigger>
  );
});

export type NavigationMenuContentProps = ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Content
>;

/** Flyout panel shown in the shared viewport while its trigger is active. */
export const NavigationMenuContent = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Content>,
  NavigationMenuContentProps
>(function NavigationMenuContent({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Content
      ref={ref}
      className={cn("yl-navigation-menu__content", className)}
      {...props}
    />
  );
});

export type NavigationMenuLinkProps = ComponentPropsWithoutRef<
  typeof NavigationMenuPrimitive.Link
>;

/** Inline navigation link. Use `asChild` to style a framework `<Link>`. */
export const NavigationMenuLink = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Link>,
  NavigationMenuLinkProps
>(function NavigationMenuLink({ className, ...props }, ref) {
  return (
    <NavigationMenuPrimitive.Link
      ref={ref}
      className={cn("yl-navigation-menu__link", className)}
      {...props}
    />
  );
});
