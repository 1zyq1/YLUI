import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "../../utils/cn.js";

/** Surface container that groups related content and actions. */
export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function Card(
  { className, ...props },
  ref,
) {
  return <div ref={ref} className={cn("yl-card", className)} {...props} />;
});

/** Top region of a card, typically holding `CardTitle` and `CardDescription`. */
export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function CardHeader({ className, ...props }, ref) {
    return <div ref={ref} className={cn("yl-card__header", className)} {...props} />;
  },
);

/** Semantic heading for a card. Renders an `<h3>` by default. */
export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  function CardTitle({ className, ...props }, ref) {
    return <h3 ref={ref} className={cn("yl-card__title", className)} {...props} />;
  },
);

/** Supporting description displayed below a card title. */
export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  function CardDescription({ className, ...props }, ref) {
    return <p ref={ref} className={cn("yl-card__description", className)} {...props} />;
  },
);

/** Main body of a card. */
export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function CardContent({ className, ...props }, ref) {
    return <div ref={ref} className={cn("yl-card__content", className)} {...props} />;
  },
);

/** Bottom region for actions or secondary information. */
export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function CardFooter({ className, ...props }, ref) {
    return <div ref={ref} className={cn("yl-card__footer", className)} {...props} />;
  },
);
