import { forwardRef, type LabelHTMLAttributes } from "react";

import { cn } from "../../utils/cn.js";

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

/**
 * Accessible form label. Associate it with a control through `htmlFor` or by
 * wrapping the control. Renders a native `<label>` and supports Server Components.
 */
export const Label = forwardRef<HTMLLabelElement, LabelProps>(function Label(
  { className, ...props },
  ref,
) {
  return <label ref={ref} className={cn("yl-label", className)} {...props} />;
});
