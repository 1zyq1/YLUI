import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "../../utils/cn.js";

export type SkeletonProps = HTMLAttributes<HTMLDivElement>;

/**
 * Loading placeholder with a subtle pulse. Hidden from assistive technology
 * by default; provide `aria-hidden={false}` and a label if it must be announced.
 */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("yl-skeleton", className)}
      {...props}
    />
  );
});
