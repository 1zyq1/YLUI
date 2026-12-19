import { forwardRef, type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../utils/cn.js";

export const badgeVariants = cva("yl-badge", {
  variants: {
    variant: {
      secondary: "yl-badge--secondary",
      primary: "yl-badge--primary",
      outline: "yl-badge--outline",
      destructive: "yl-badge--destructive",
      success: "yl-badge--success",
      warning: "yl-badge--warning",
      info: "yl-badge--info",
    },
    size: {
      sm: "yl-badge--sm",
      md: "yl-badge--md",
    },
  },
  defaultVariants: {
    variant: "secondary",
    size: "md",
  },
});

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

/**
 * Compact status label for metadata, counts and states. Uses soft tints so
 * badges remain legible without competing with primary actions.
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { className, variant, size, ...props },
  ref,
) {
  return (
    <span ref={ref} className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
});
