import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "../../utils/cn.js";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Visual control size. */
  size?: "sm" | "md" | "lg";
  /** Mark the field as invalid and expose `aria-invalid` to assistive tech. */
  invalid?: boolean;
}

/**
 * Single-line text input. Works in Server Components when no event handlers
 * are attached, and forwards all native input attributes and refs.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, size = "md", invalid = false, type = "text", "aria-invalid": ariaInvalid, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      type={type}
      className={cn("yl-input", `yl-input--${size}`, className)}
      aria-invalid={invalid ? true : ariaInvalid}
      {...props}
    />
  );
});
