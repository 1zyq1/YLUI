import { forwardRef, type TextareaHTMLAttributes } from "react";

import { cn } from "../../utils/cn.js";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Mark the field as invalid and expose `aria-invalid` to assistive tech. */
  invalid?: boolean;
  /** Allow vertical resizing only (default) or lock the size. */
  resize?: "none" | "vertical";
}

/**
 * Multi-line text input. Forwards native attributes and refs and defaults to
 * three rows with vertical resizing.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    className,
    invalid = false,
    resize = "vertical",
    rows = 3,
    "aria-invalid": ariaInvalid,
    ...props
  },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn("yl-textarea", resize === "none" && "yl-textarea--no-resize", className)}
      aria-invalid={invalid ? true : ariaInvalid}
      {...props}
    />
  );
});
