"use client";

import {
  forwardRef,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import { Tabs as TabsPrimitive } from "radix-ui";

import { cn } from "../../utils/cn.js";

export const Tabs = TabsPrimitive.Root;

export type TabsProps = ComponentProps<typeof TabsPrimitive.Root>;

export type TabsListProps = ComponentPropsWithoutRef<typeof TabsPrimitive.List>;

/** Horizontal or vertical tab bar. Arrow keys move focus between triggers. */
export const TabsList = forwardRef<ComponentRef<typeof TabsPrimitive.List>, TabsListProps>(
  function TabsList({ className, ...props }, ref) {
    return <TabsPrimitive.List ref={ref} className={cn("yl-tabs__list", className)} {...props} />;
  },
);

export type TabsTriggerProps = ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>;

/** Activates its associated `TabsContent` panel. */
export const TabsTrigger = forwardRef<ComponentRef<typeof TabsPrimitive.Trigger>, TabsTriggerProps>(
  function TabsTrigger({ className, ...props }, ref) {
    return (
      <TabsPrimitive.Trigger ref={ref} className={cn("yl-tabs__trigger", className)} {...props} />
    );
  },
);

export type TabsContentProps = ComponentPropsWithoutRef<typeof TabsPrimitive.Content>;

/** Panel shown while its matching `TabsTrigger` is active. */
export const TabsContent = forwardRef<ComponentRef<typeof TabsPrimitive.Content>, TabsContentProps>(
  function TabsContent({ className, ...props }, ref) {
    return (
      <TabsPrimitive.Content ref={ref} className={cn("yl-tabs__content", className)} {...props} />
    );
  },
);
