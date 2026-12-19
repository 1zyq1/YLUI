"use client";

import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type HTMLAttributes,
} from "react";
import { Command as CommandPrimitive } from "cmdk";
import { Search } from "lucide-react";

import { cn } from "../../utils/cn.js";

export type CommandProps = ComponentPropsWithoutRef<typeof CommandPrimitive>;

/**
 * Fast, accessible command menu powered by cmdk. Compose it with `CommandInput`,
 * `CommandList`, `CommandEmpty`, `CommandGroup` and `CommandItem`. Keyboard
 * navigation (arrow keys, Enter, Home/End) and filtering work automatically.
 */
export const Command = forwardRef<ComponentRef<typeof CommandPrimitive>, CommandProps>(
  function Command({ className, ...props }, ref) {
    return <CommandPrimitive ref={ref} className={cn("yl-command", className)} {...props} />;
  },
);

export const CommandLoading = forwardRef<
  ComponentRef<typeof CommandPrimitive.Loading>,
  ComponentPropsWithoutRef<typeof CommandPrimitive.Loading>
>(function CommandLoading({ className, ...props }, ref) {
  return (
    <CommandPrimitive.Loading ref={ref} className={cn("yl-command__loading", className)} {...props} />
  );
});

export type CommandInputProps = ComponentPropsWithoutRef<typeof CommandPrimitive.Input>;

/** Search input with a leading search icon. Filtering is handled by cmdk. */
export const CommandInput = forwardRef<
  ComponentRef<typeof CommandPrimitive.Input>,
  CommandInputProps
>(function CommandInput({ className, ...props }, ref) {
  return (
    <div className="yl-command__input-wrapper" data-slot="command-input-wrapper">
      <Search className="yl-command__search-icon" aria-hidden="true" />
      <CommandPrimitive.Input ref={ref} className={cn("yl-command__input", className)} {...props} />
    </div>
  );
});

export const CommandList = forwardRef<
  ComponentRef<typeof CommandPrimitive.List>,
  ComponentPropsWithoutRef<typeof CommandPrimitive.List>
>(function CommandList({ className, ...props }, ref) {
  return <CommandPrimitive.List ref={ref} className={cn("yl-command__list", className)} {...props} />;
});

export const CommandEmpty = forwardRef<
  ComponentRef<typeof CommandPrimitive.Empty>,
  ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>
>(function CommandEmpty({ className, ...props }, ref) {
  return <CommandPrimitive.Empty ref={ref} className={cn("yl-command__empty", className)} {...props} />;
});

export const CommandGroup = forwardRef<
  ComponentRef<typeof CommandPrimitive.Group>,
  ComponentPropsWithoutRef<typeof CommandPrimitive.Group>
>(function CommandGroup({ className, ...props }, ref) {
  return <CommandPrimitive.Group ref={ref} className={cn("yl-command__group", className)} {...props} />;
});

export const CommandItem = forwardRef<
  ComponentRef<typeof CommandPrimitive.Item>,
  ComponentPropsWithoutRef<typeof CommandPrimitive.Item>
>(function CommandItem({ className, ...props }, ref) {
  return <CommandPrimitive.Item ref={ref} className={cn("yl-command__item", className)} {...props} />;
});

export const CommandSeparator = forwardRef<
  ComponentRef<typeof CommandPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof CommandPrimitive.Separator>
>(function CommandSeparator({ className, ...props }, ref) {
  return (
    <CommandPrimitive.Separator
      ref={ref}
      className={cn("yl-command__separator", className)}
      {...props}
    />
  );
});

export type CommandShortcutProps = HTMLAttributes<HTMLSpanElement>;

/** Right-aligned keyboard hint rendered inside a `CommandItem`. */
export function CommandShortcut({ className, ...props }: CommandShortcutProps) {
  return <span className={cn("yl-command__shortcut", className)} {...props} />;
}
