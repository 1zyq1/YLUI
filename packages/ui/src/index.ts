/**
 * YLUI — Minimal. Consistent. Beautiful.
 *
 * Import components and hooks from "ylui" and load the compiled stylesheet
 * once with `import "ylui/styles.css"`.
 */

// ---------------------------------------------------------------------------
// P0 — Foundations & forms
// ---------------------------------------------------------------------------
export { Button, buttonVariants, type ButtonProps } from "./components/button/index.js";
export { Input, type InputProps } from "./components/input/index.js";
export { Textarea, type TextareaProps } from "./components/textarea/index.js";
export { Label, type LabelProps } from "./components/label/index.js";
export { Checkbox, type CheckboxProps } from "./components/checkbox/index.js";
export { Switch, type SwitchProps } from "./components/switch/index.js";
export {
  RadioGroup,
  RadioGroupItem,
  type RadioGroupItemProps,
  type RadioGroupProps,
} from "./components/radio-group/index.js";
export { Badge, badgeVariants, type BadgeProps } from "./components/badge/index.js";
export {
  Avatar,
  AvatarFallback,
  AvatarImage,
  type AvatarFallbackProps,
  type AvatarImageProps,
  type AvatarProps,
} from "./components/avatar/index.js";
export { Separator, type SeparatorProps } from "./components/separator/index.js";
export { Skeleton, type SkeletonProps } from "./components/skeleton/index.js";
export {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./components/card/index.js";

// ---------------------------------------------------------------------------
// P1 — Overlays, navigation & feedback
// ---------------------------------------------------------------------------
export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  type DialogCloseProps,
  type DialogContentProps,
  type DialogOverlayProps,
  type DialogProps,
  type DialogTriggerProps,
} from "./components/dialog/index.js";
export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
  type AlertDialogActionProps,
  type AlertDialogCancelProps,
  type AlertDialogContentProps,
  type AlertDialogOverlayProps,
  type AlertDialogProps,
  type AlertDialogTriggerProps,
} from "./components/alert-dialog/index.js";
export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  type DropdownMenuCheckboxItemProps,
  type DropdownMenuCheckedState,
  type DropdownMenuContentProps,
  type DropdownMenuItemProps,
  type DropdownMenuLabelProps,
  type DropdownMenuProps,
  type DropdownMenuRadioGroupProps,
  type DropdownMenuRadioItemProps,
  type DropdownMenuSeparatorProps,
  type DropdownMenuShortcutProps,
  type DropdownMenuSubContentProps,
  type DropdownMenuSubTriggerProps,
  type DropdownMenuTriggerProps,
} from "./components/dropdown-menu/index.js";
export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  type SelectContentProps,
  type SelectItemProps,
  type SelectLabelProps,
  type SelectProps,
  type SelectScrollDownButtonProps,
  type SelectScrollUpButtonProps,
  type SelectSeparatorProps,
  type SelectTriggerProps,
} from "./components/select/index.js";
export {
  Popover,
  PopoverAnchor,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
  type PopoverAnchorProps,
  type PopoverCloseProps,
  type PopoverContentProps,
  type PopoverProps,
  type PopoverTriggerProps,
} from "./components/popover/index.js";
export {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  type TooltipContentProps,
  type TooltipProps,
  type TooltipProviderProps,
  type TooltipTriggerProps,
} from "./components/tooltip/index.js";
export {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  type TabsContentProps,
  type TabsListProps,
  type TabsProps,
  type TabsTriggerProps,
} from "./components/tabs/index.js";
export {
  ToastProvider,
  useToast,
  type ToastActionOptions,
  type ToastContextValue,
  type ToastOptions,
  type ToastProviderProps,
  type ToastVariant,
} from "./components/toast/index.js";
export {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
  type AccordionContentProps,
  type AccordionHeaderProps,
  type AccordionItemProps,
  type AccordionProps,
  type AccordionTriggerProps,
} from "./components/accordion/index.js";
export {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
  CommandSeparator,
  CommandShortcut,
  type CommandInputProps,
  type CommandProps,
  type CommandShortcutProps,
} from "./components/command/index.js";

// ---------------------------------------------------------------------------
// P2 — Data, dates & advanced controls
// ---------------------------------------------------------------------------
export {
  DataTable,
  type DataTableColumn,
  type DataTableProps,
  type DataTableSortDirection,
  type DataTableSortState,
  type DataTableSortValue,
} from "./components/data-table/index.js";
export { DatePicker, type DatePickerProps } from "./components/date-picker/index.js";
export { Calendar, type CalendarProps } from "./components/calendar/index.js";
export { Combobox, type ComboboxOption, type ComboboxProps } from "./components/combobox/index.js";
export {
  Pagination,
  getPaginationItems,
  type PaginationItem,
  type PaginationProps,
} from "./components/pagination/index.js";
export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  type ContextMenuCheckboxItemProps,
  type ContextMenuCheckedState,
  type ContextMenuContentProps,
  type ContextMenuItemProps,
  type ContextMenuLabelProps,
  type ContextMenuProps,
  type ContextMenuRadioGroupProps,
  type ContextMenuRadioItemProps,
  type ContextMenuSeparatorProps,
  type ContextMenuShortcutProps,
  type ContextMenuSubContentProps,
  type ContextMenuSubTriggerProps,
  type ContextMenuTriggerProps,
} from "./components/context-menu/index.js";
export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  type NavigationMenuContentProps,
  type NavigationMenuItemProps,
  type NavigationMenuLinkProps,
  type NavigationMenuListProps,
  type NavigationMenuProps,
  type NavigationMenuTriggerProps,
} from "./components/navigation-menu/index.js";
export { Slider, type SliderProps } from "./components/slider/index.js";
export { Progress, type ProgressProps } from "./components/progress/index.js";
export { ScrollArea, type ScrollAreaProps } from "./components/scroll-area/index.js";

// ---------------------------------------------------------------------------
// Providers
// ---------------------------------------------------------------------------
export {
  PortalContainerProvider,
  usePortalContainer,
  type PortalContainerProviderProps,
} from "./providers/portal-container-provider.js";
export {
  DEFAULT_THEME_STORAGE_KEY,
  ThemeProvider,
  ThemeScript,
  getThemeScript,
  useTheme,
  type ThemeContextValue,
  type ThemeProviderProps,
  type ThemeScriptProps,
} from "./providers/theme-provider.js";

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------
export {
  useControllableState,
  type UseControllableStateOptions,
} from "./hooks/use-controllable-state.js";
export {
  useCopyToClipboard,
  type UseCopyToClipboardOptions,
  type UseCopyToClipboardReturn,
} from "./hooks/use-copy-to-clipboard.js";
export { useMediaQuery } from "./hooks/use-media-query.js";

// ---------------------------------------------------------------------------
// Utilities & theming helpers
// ---------------------------------------------------------------------------
export { cn } from "./utils/cn.js";
export {
  accentNames,
  accentPresets,
  createThemeCSS,
  type AccentColors,
  type AccentName,
  type AccentPreset,
  type CreateThemeOptions,
  type RadiusOverrides,
  type ResolvedTheme,
  type Theme,
  type ThemeOverrideValue,
  type ThemeValuePair,
} from "./utils/theme.js";
