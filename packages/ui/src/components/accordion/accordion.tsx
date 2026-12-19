"use client";

import {
  forwardRef,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { ChevronDown } from "lucide-react";

import { cn } from "../../utils/cn.js";

export type AccordionProps = ComponentProps<typeof AccordionPrimitive.Root>;

/** Root container. Use `type="single"` or `type="multiple"` and optionally `collapsible`. */
export const Accordion = forwardRef<ComponentRef<typeof AccordionPrimitive.Root>, AccordionProps>(
  function Accordion({ className, ...props }, ref) {
    return (
      <AccordionPrimitive.Root ref={ref} className={cn("yl-accordion", className)} {...props} />
    );
  },
);
export type AccordionItemProps = ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>;
export type AccordionHeaderProps = ComponentPropsWithoutRef<typeof AccordionPrimitive.Header>;
export type AccordionTriggerProps = ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>;
export type AccordionContentProps = ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>;

/** A collapsible section inside an `Accordion`. */
export const AccordionItem = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Item>,
  AccordionItemProps
>(function AccordionItem({ className, ...props }, ref) {
  return (
    <AccordionPrimitive.Item ref={ref} className={cn("yl-accordion__item", className)} {...props} />
  );
});

/** Semantic heading wrapper around an `AccordionTrigger`. */
export const AccordionHeader = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Header>,
  AccordionHeaderProps
>(function AccordionHeader({ className, ...props }, ref) {
  return (
    <AccordionPrimitive.Header
      ref={ref}
      className={cn("yl-accordion__header", className)}
      {...props}
    />
  );
});

/** Button that expands or collapses its section. */
export const AccordionTrigger = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(function AccordionTrigger({ className, children, ...props }, ref) {
  return (
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn("yl-accordion__trigger", className)}
      {...props}
    >
      <span className="yl-accordion__trigger-text">{children}</span>
      <ChevronDown className="yl-accordion__chevron" aria-hidden="true" />
    </AccordionPrimitive.Trigger>
  );
});

/** Animated panel revealed when its section is open. */
export const AccordionContent = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Content>,
  AccordionContentProps
>(function AccordionContent({ className, children, ...props }, ref) {
  return (
    <AccordionPrimitive.Content
      ref={ref}
      className={cn("yl-accordion__content", className)}
      {...props}
    >
      <div className="yl-accordion__content-inner">{children}</div>
    </AccordionPrimitive.Content>
  );
});
