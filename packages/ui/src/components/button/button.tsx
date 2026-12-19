"use client";

import { forwardRef, type ButtonHTMLAttributes, type MouseEvent } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import { Slot as SlotPrimitive } from "radix-ui";

import { cn } from "../../utils/cn.js";

export const buttonVariants = cva("yl-button", {
  variants: {
    variant: {
      primary: "yl-button--primary",
      secondary: "yl-button--secondary",
      outline: "yl-button--outline",
      ghost: "yl-button--ghost",
      destructive: "yl-button--destructive",
      link: "yl-button--link",
    },
    size: {
      sm: "yl-button--sm",
      md: "yl-button--md",
      lg: "yl-button--lg",
      icon: "yl-button--icon",
      "icon-sm": "yl-button--icon-sm",
      "icon-lg": "yl-button--icon-lg",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the single child element (for example a link) with button styling. */
  asChild?: boolean;
  /** Show a spinner, block activation and expose `aria-busy`. */
  loading?: boolean;
}

/**
 * Buttons trigger an action. Use `primary` for the main action, `secondary`
 * or `outline` for supporting actions, and `ghost` for low-emphasis controls.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant,
    size,
    asChild = false,
    loading = false,
    disabled = false,
    children,
    onClick,
    type,
    ...props
  },
  ref,
) {
  const classes = cn(buttonVariants({ variant, size }), className);
  const isDisabled = disabled || loading;

  if (asChild) {
    return (
      <SlotPrimitive.Slot
        ref={ref}
        className={classes}
        data-loading={loading ? "" : undefined}
        aria-busy={loading || undefined}
        aria-disabled={isDisabled || undefined}
        onClickCapture={
          loading
            ? (event) => {
                event.preventDefault();
                event.stopPropagation();
              }
            : undefined
        }
        onClick={(event) => {
          onClick?.(event as MouseEvent<HTMLButtonElement>);
        }}
        {...props}
      >
        {children}
      </SlotPrimitive.Slot>
    );
  }

  return (
    <button
      ref={ref}
      type={type ?? "button"}
      className={classes}
      disabled={isDisabled}
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      onClick={onClick}
      {...props}
    >
      {loading ? <LoaderCircle className="yl-button__spinner" aria-hidden="true" /> : null}
      {children}
    </button>
  );
});
