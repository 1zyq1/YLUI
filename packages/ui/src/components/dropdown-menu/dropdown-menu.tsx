"use client";

import {
  forwardRef,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import { Check, ChevronRight } from "lucide-react";

import { useControllableState } from "../../hooks/use-controllable-state.js";
import { usePortalContainer } from "../../providers/portal-container-provider.js";
import { cn } from "../../utils/cn.js";

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;
export const DropdownMenuPortal = DropdownMenuPrimitive.Portal;
export const DropdownMenuSub = DropdownMenuPrimitive.Sub;

export type DropdownMenuProps = ComponentProps<typeof DropdownMenuPrimitive.Root>;
export type DropdownMenuTriggerProps = ComponentProps<typeof DropdownMenuPrimitive.Trigger>;

export type DropdownMenuCheckedState = boolean | "indeterminate";

export interface DropdownMenuRadioGroupProps
  extends Omit<
    ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioGroup>,
    "value" | "defaultValue" | "onValueChange"
  > {
  /** Controlled selected value. */
  value?: string;
  /** Initial selected value when uncontrolled. */
  defaultValue?: string;
  /** Called when the selected radio value changes. */
  onValueChange?: (value: string) => void;
}

/** Groups radio items. Supports both controlled and uncontrolled selection. */
export const DropdownMenuRadioGroup = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.RadioGroup>,
  DropdownMenuRadioGroupProps
>(function DropdownMenuRadioGroup(
  { value: valueProp, defaultValue, onValueChange, ...props },
  ref,
) {
  const [value, setValue] = useControllableState<string>({
    prop: valueProp,
    defaultProp: defaultValue ?? "",
    onChange: onValueChange,
  });
  return (
    <DropdownMenuPrimitive.RadioGroup
      ref={ref}
      value={value}
      onValueChange={setValue}
      {...props}
    />
  );
});

export interface DropdownMenuContentProps
  extends ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content> {
  /** Portal target. Defaults to the nearest `PortalContainerProvider`, then `document.body`. */
  container?: HTMLElement | null;
}

/** Floating menu panel. Rendered in a portal and positioned against the trigger. */
export const DropdownMenuContent = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Content>,
  DropdownMenuContentProps
>(function DropdownMenuContent(
  { className, container, sideOffset = 6, collisionPadding = 8, ...props },
  ref,
) {
  const contextContainer = usePortalContainer();
  const portalContainer = container ?? contextContainer ?? undefined;

  return (
    <DropdownMenuPrimitive.Portal container={portalContainer}>
      <DropdownMenuPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn("yl-dropdown__content yl-floating", className)}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
});

export interface DropdownMenuItemProps
  extends ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> {
  /** Align the item label with items that have a leading indicator. */
  inset?: boolean;
  /** Use `destructive` for irreversible or dangerous actions. */
  variant?: "default" | "destructive";
}

/** A single actionable menu row. */
export const DropdownMenuItem = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Item>,
  DropdownMenuItemProps
>(function DropdownMenuItem({ className, inset = false, variant = "default", ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Item
      ref={ref}
      className={cn("yl-dropdown__item", className)}
      data-inset={inset ? "" : undefined}
      data-variant={variant}
      {...props}
    />
  );
});

export interface DropdownMenuCheckboxItemProps
  extends Omit<
    ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>,
    "checked" | "onCheckedChange"
  > {
  /** Controlled checked state. Use `"indeterminate"` for a partial state. */
  checked?: DropdownMenuCheckedState;
  /** Initial checked state when uncontrolled. Defaults to `false`. */
  defaultChecked?: boolean;
  /** Called when the checked state changes. */
  onCheckedChange?: (checked: DropdownMenuCheckedState) => void;
  /** Close the menu after toggling. Defaults to `false` so several options can be toggled. */
  closeOnSelect?: boolean;
}

/** A menu row with a toggleable checked state. Works controlled or uncontrolled. */
export const DropdownMenuCheckboxItem = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  DropdownMenuCheckboxItemProps
>(function DropdownMenuCheckboxItem(
  {
    className,
    children,
    checked: checkedProp,
    defaultChecked = false,
    onCheckedChange,
    onSelect,
    closeOnSelect = false,
    ...props
  },
  ref,
) {
  const [checked, setChecked] = useControllableState<DropdownMenuCheckedState>({
    prop: checkedProp,
    defaultProp: defaultChecked,
    onChange: onCheckedChange,
  });

  return (
    <DropdownMenuPrimitive.CheckboxItem
      ref={ref}
      checked={checked}
      onCheckedChange={setChecked}
      onSelect={(event) => {
        onSelect?.(event);
        if (!closeOnSelect) event.preventDefault();
      }}
      className={cn("yl-dropdown__item yl-dropdown__item--indicator", className)}
      {...props}
    >
      <span className="yl-dropdown__indicator">
        <DropdownMenuPrimitive.ItemIndicator>
          <Check aria-hidden="true" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
});

export interface DropdownMenuRadioItemProps
  extends ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem> {
  /**
   * Close the menu after selecting. Defaults to `false`, which keeps
   * uncontrolled radio groups interactive across selections.
   */
  closeOnSelect?: boolean;
}

/** A selectable row inside a `DropdownMenuRadioGroup`. */
export const DropdownMenuRadioItem = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.RadioItem>,
  DropdownMenuRadioItemProps
>(function DropdownMenuRadioItem({ className, children, onSelect, closeOnSelect = false, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.RadioItem
      ref={ref}
      onSelect={(event) => {
        onSelect?.(event);
        if (!closeOnSelect) event.preventDefault();
      }}
      className={cn("yl-dropdown__item yl-dropdown__item--indicator", className)}
      {...props}
    >
      <span className="yl-dropdown__indicator">
        <DropdownMenuPrimitive.ItemIndicator>
          <span className="yl-dropdown__radio-dot" aria-hidden="true" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
});

export interface DropdownMenuLabelProps
  extends ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> {
  inset?: boolean;
}

/** Non-interactive group label. */
export const DropdownMenuLabel = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Label>,
  DropdownMenuLabelProps
>(function DropdownMenuLabel({ className, inset = false, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Label
      ref={ref}
      className={cn("yl-dropdown__label", className)}
      data-inset={inset ? "" : undefined}
      {...props}
    />
  );
});

export type DropdownMenuSeparatorProps = ComponentPropsWithoutRef<
  typeof DropdownMenuPrimitive.Separator
>;

/** Horizontal divider between groups of menu items. */
export const DropdownMenuSeparator = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Separator>,
  DropdownMenuSeparatorProps
>(function DropdownMenuSeparator({ className, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Separator
      ref={ref}
      className={cn("yl-dropdown__separator", className)}
      {...props}
    />
  );
});

export type DropdownMenuShortcutProps = ComponentPropsWithoutRef<"span">;

/** Right-aligned keyboard shortcut hint for a menu item. */
export function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps) {
  return <span className={cn("yl-dropdown__shortcut", className)} {...props} />;
}

export interface DropdownMenuSubTriggerProps
  extends ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> {
  inset?: boolean;
}

/** Opens a nested submenu on hover, click or keyboard arrow keys. */
export const DropdownMenuSubTrigger = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.SubTrigger>,
  DropdownMenuSubTriggerProps
>(function DropdownMenuSubTrigger({ className, inset = false, children, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      ref={ref}
      className={cn("yl-dropdown__item yl-dropdown__sub-trigger", className)}
      data-inset={inset ? "" : undefined}
      {...props}
    >
      {children}
      <ChevronRight className="yl-dropdown__sub-chevron" aria-hidden="true" />
    </DropdownMenuPrimitive.SubTrigger>
  );
});

export interface DropdownMenuSubContentProps
  extends ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent> {
  /** Portal target. Defaults to the nearest `PortalContainerProvider`, then `document.body`. */
  container?: HTMLElement | null;
}

/** Floating panel for a nested submenu. */
export const DropdownMenuSubContent = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.SubContent>,
  DropdownMenuSubContentProps
>(function DropdownMenuSubContent(
  { className, container, sideOffset = 6, collisionPadding = 8, ...props },
  ref,
) {
  const contextContainer = usePortalContainer();
  const portalContainer = container ?? contextContainer ?? undefined;

  return (
    <DropdownMenuPrimitive.Portal container={portalContainer}>
      <DropdownMenuPrimitive.SubContent
        ref={ref}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn("yl-dropdown__content yl-dropdown__content--sub yl-floating", className)}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
});
