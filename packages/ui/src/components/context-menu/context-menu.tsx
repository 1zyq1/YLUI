"use client";

import {
  forwardRef,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import { ContextMenu as ContextMenuPrimitive } from "radix-ui";
import { Check, ChevronRight } from "lucide-react";

import { useControllableState } from "../../hooks/use-controllable-state.js";
import { usePortalContainer } from "../../providers/portal-container-provider.js";
import { cn } from "../../utils/cn.js";

export const ContextMenu = ContextMenuPrimitive.Root;
export const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
export const ContextMenuGroup = ContextMenuPrimitive.Group;
export const ContextMenuPortal = ContextMenuPrimitive.Portal;
export const ContextMenuSub = ContextMenuPrimitive.Sub;

export type ContextMenuProps = ComponentProps<typeof ContextMenuPrimitive.Root>;
export type ContextMenuTriggerProps = ComponentProps<typeof ContextMenuPrimitive.Trigger>;
export type ContextMenuCheckedState = boolean | "indeterminate";

export interface ContextMenuRadioGroupProps
  extends Omit<
    ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioGroup>,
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
export const ContextMenuRadioGroup = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.RadioGroup>,
  ContextMenuRadioGroupProps
>(function ContextMenuRadioGroup(
  { value: valueProp, defaultValue, onValueChange, ...props },
  ref,
) {
  const [value, setValue] = useControllableState<string>({
    prop: valueProp,
    defaultProp: defaultValue ?? "",
    onChange: onValueChange,
  });
  return (
    <ContextMenuPrimitive.RadioGroup
      ref={ref}
      value={value}
      onValueChange={setValue}
      {...props}
    />
  );
});

export interface ContextMenuContentProps
  extends ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content> {
  /** Portal target. Defaults to the nearest `PortalContainerProvider`, then `document.body`. */
  container?: HTMLElement | null;
}

/**
 * Menu opened by right-clicking, long-pressing or pressing the context-menu
 * key on its trigger. Styled consistently with `DropdownMenu`.
 */
export const ContextMenuContent = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Content>,
  ContextMenuContentProps
>(function ContextMenuContent({ className, container, collisionPadding = 8, ...props }, ref) {
  const contextContainer = usePortalContainer();
  const portalContainer = container ?? contextContainer ?? undefined;

  return (
    <ContextMenuPrimitive.Portal container={portalContainer}>
      <ContextMenuPrimitive.Content
        ref={ref}
        collisionPadding={collisionPadding}
        className={cn("yl-dropdown__content yl-context-menu__content yl-floating", className)}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  );
});

export interface ContextMenuItemProps
  extends ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Item> {
  /** Align the label with items that have a leading indicator. */
  inset?: boolean;
  /** Use `destructive` for irreversible or dangerous actions. */
  variant?: "default" | "destructive";
}

/** A single actionable context-menu row. */
export const ContextMenuItem = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Item>,
  ContextMenuItemProps
>(function ContextMenuItem({ className, inset = false, variant = "default", ...props }, ref) {
  return (
    <ContextMenuPrimitive.Item
      ref={ref}
      className={cn("yl-dropdown__item", className)}
      data-inset={inset ? "" : undefined}
      data-variant={variant}
      {...props}
    />
  );
});

export interface ContextMenuCheckboxItemProps
  extends Omit<
    ComponentPropsWithoutRef<typeof ContextMenuPrimitive.CheckboxItem>,
    "checked" | "onCheckedChange"
  > {
  /** Controlled checked state. Use `"indeterminate"` for a partial state. */
  checked?: ContextMenuCheckedState;
  /** Initial checked state when uncontrolled. Defaults to `false`. */
  defaultChecked?: boolean;
  /** Called when the checked state changes. */
  onCheckedChange?: (checked: ContextMenuCheckedState) => void;
  /** Close the menu after toggling. Defaults to `false`. */
  closeOnSelect?: boolean;
}

/** A menu row with a toggleable checked state. Works controlled or uncontrolled. */
export const ContextMenuCheckboxItem = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.CheckboxItem>,
  ContextMenuCheckboxItemProps
>(function ContextMenuCheckboxItem(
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
  const [checked, setChecked] = useControllableState<ContextMenuCheckedState>({
    prop: checkedProp,
    defaultProp: defaultChecked,
    onChange: onCheckedChange,
  });

  return (
    <ContextMenuPrimitive.CheckboxItem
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
        <ContextMenuPrimitive.ItemIndicator>
          <Check aria-hidden="true" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
});

export interface ContextMenuRadioItemProps
  extends ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioItem> {
  /** Close the menu after selecting. Defaults to `false`. */
  closeOnSelect?: boolean;
}

export const ContextMenuRadioItem = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.RadioItem>,
  ContextMenuRadioItemProps
>(function ContextMenuRadioItem({ className, children, onSelect, closeOnSelect = false, ...props }, ref) {
  return (
    <ContextMenuPrimitive.RadioItem
      ref={ref}
      onSelect={(event) => {
        onSelect?.(event);
        if (!closeOnSelect) event.preventDefault();
      }}
      className={cn("yl-dropdown__item yl-dropdown__item--indicator", className)}
      {...props}
    >
      <span className="yl-dropdown__indicator">
        <ContextMenuPrimitive.ItemIndicator>
          <span className="yl-dropdown__radio-dot" aria-hidden="true" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
});

export interface ContextMenuLabelProps
  extends ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Label> {
  inset?: boolean;
}

export const ContextMenuLabel = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Label>,
  ContextMenuLabelProps
>(function ContextMenuLabel({ className, inset = false, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Label
      ref={ref}
      className={cn("yl-dropdown__label", className)}
      data-inset={inset ? "" : undefined}
      {...props}
    />
  );
});

export type ContextMenuSeparatorProps = ComponentPropsWithoutRef<
  typeof ContextMenuPrimitive.Separator
>;

export const ContextMenuSeparator = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Separator>,
  ContextMenuSeparatorProps
>(function ContextMenuSeparator({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Separator
      ref={ref}
      className={cn("yl-dropdown__separator", className)}
      {...props}
    />
  );
});

export type ContextMenuShortcutProps = ComponentPropsWithoutRef<"span">;

export function ContextMenuShortcut({ className, ...props }: ContextMenuShortcutProps) {
  return <span className={cn("yl-dropdown__shortcut", className)} {...props} />;
}

export interface ContextMenuSubTriggerProps
  extends ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubTrigger> {
  inset?: boolean;
}

export const ContextMenuSubTrigger = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.SubTrigger>,
  ContextMenuSubTriggerProps
>(function ContextMenuSubTrigger({ className, inset = false, children, ...props }, ref) {
  return (
    <ContextMenuPrimitive.SubTrigger
      ref={ref}
      className={cn("yl-dropdown__item yl-dropdown__sub-trigger", className)}
      data-inset={inset ? "" : undefined}
      {...props}
    >
      {children}
      <ChevronRight className="yl-dropdown__sub-chevron" aria-hidden="true" />
    </ContextMenuPrimitive.SubTrigger>
  );
});

export interface ContextMenuSubContentProps
  extends ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubContent> {
  /** Portal target. Defaults to the nearest `PortalContainerProvider`, then `document.body`. */
  container?: HTMLElement | null;
}

export const ContextMenuSubContent = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.SubContent>,
  ContextMenuSubContentProps
>(function ContextMenuSubContent({ className, container, ...props }, ref) {
  const contextContainer = usePortalContainer();
  const portalContainer = container ?? contextContainer ?? undefined;

  return (
    <ContextMenuPrimitive.Portal container={portalContainer}>
      <ContextMenuPrimitive.SubContent
        ref={ref}
        className={cn("yl-dropdown__content yl-dropdown__content--sub yl-floating", className)}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  );
});
