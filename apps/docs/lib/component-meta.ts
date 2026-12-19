export type ComponentCategory = "General" | "Forms" | "Overlays" | "Navigation" | "Data Display";
export type ComponentPhase = "P0" | "P1" | "P2";

export interface ComponentMeta {
  slug: string;
  name: string;
  category: ComponentCategory;
  phase: ComponentPhase;
  description: string;
  keywords: string[];
}

export const componentCategories: {
  name: ComponentCategory;
  description: string;
}[] = [
  { name: "General", description: "Building blocks for layout, identity and actions." },
  { name: "Forms", description: "Inputs, selections and date controls with clear validation states." },
  { name: "Overlays", description: "Dialogs, menus and floating surfaces that stay out of the way." },
  { name: "Navigation", description: "Move between views and reveal information progressively." },
  { name: "Data Display", description: "Present dense data and progress with clarity." },
];

export const componentMeta: readonly ComponentMeta[] = [
  // General
  {
    slug: "button",
    name: "Button",
    category: "General",
    phase: "P0",
    description:
      "Trigger actions with six visual variants, three sizes, loading states and asChild composition.",
    keywords: ["action", "click", "submit", "loading", "asChild", "icon"],
  },
  {
    slug: "badge",
    name: "Badge",
    category: "General",
    phase: "P0",
    description: "Compact status and metadata labels in seven soft-toned variants.",
    keywords: ["tag", "chip", "status", "label"],
  },
  {
    slug: "avatar",
    name: "Avatar",
    category: "General",
    phase: "P0",
    description: "User avatar with image loading and a graceful initials fallback.",
    keywords: ["user", "profile", "image", "initials", "fallback"],
  },
  {
    slug: "separator",
    name: "Separator",
    category: "General",
    phase: "P0",
    description: "Horizontal or vertical divider for grouping related content.",
    keywords: ["divider", "hr", "line"],
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    category: "General",
    phase: "P0",
    description: "Subtle loading placeholder that respects reduced motion preferences.",
    keywords: ["loading", "placeholder", "shimmer", "pulse"],
  },
  {
    slug: "card",
    name: "Card",
    category: "General",
    phase: "P0",
    description: "Structured surface for grouping related content and actions.",
    keywords: ["panel", "surface", "container", "box"],
  },

  // Forms
  {
    slug: "input",
    name: "Input",
    category: "Forms",
    phase: "P0",
    description: "Single-line text field with sizes, invalid state and native input props.",
    keywords: ["text", "form", "field", "email", "password"],
  },
  {
    slug: "textarea",
    name: "Textarea",
    category: "Forms",
    phase: "P0",
    description: "Multi-line text field with vertical resizing and validation states.",
    keywords: ["text", "form", "multiline", "notes"],
  },
  {
    slug: "label",
    name: "Label",
    category: "Forms",
    phase: "P0",
    description: "Accessible form label associated with controls via htmlFor or nesting.",
    keywords: ["form", "field", "caption"],
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    category: "Forms",
    phase: "P0",
    description: "Tri-state checkbox supporting checked, unchecked and indeterminate values.",
    keywords: ["form", "toggle", "indeterminate", "multi-select"],
  },
  {
    slug: "switch",
    name: "Switch",
    category: "Forms",
    phase: "P0",
    description: "Toggle control for settings that take effect immediately.",
    keywords: ["toggle", "setting", "on", "off"],
  },
  {
    slug: "radio-group",
    name: "RadioGroup",
    category: "Forms",
    phase: "P0",
    description: "Mutually exclusive options with roving focus and full keyboard support.",
    keywords: ["radio", "option", "choice", "form"],
  },
  {
    slug: "select",
    name: "Select",
    category: "Forms",
    phase: "P1",
    description: "Accessible select with grouped options, typeahead and keyboard navigation.",
    keywords: ["dropdown", "option", "listbox", "form"],
  },
  {
    slug: "combobox",
    name: "Combobox",
    category: "Forms",
    phase: "P2",
    description: "Searchable single-select with filtering, loading and clearable states.",
    keywords: ["autocomplete", "search", "select", "filter"],
  },
  {
    slug: "date-picker",
    name: "DatePicker",
    category: "Forms",
    phase: "P2",
    description: "Popover date picker composed from Calendar, with optional clear and limits.",
    keywords: ["date", "calendar", "popover", "form"],
  },
  {
    slug: "calendar",
    name: "Calendar",
    category: "Forms",
    phase: "P2",
    description: "Locale-aware month calendar with single selection and keyboard grid navigation.",
    keywords: ["date", "month", "day", "schedule"],
  },
  {
    slug: "slider",
    name: "Slider",
    category: "Forms",
    phase: "P2",
    description: "Single-value or range slider with keyboard and pointer support.",
    keywords: ["range", "value", "volume", "price"],
  },

  // Overlays
  {
    slug: "dialog",
    name: "Dialog",
    category: "Overlays",
    phase: "P1",
    description: "Accessible modal dialog with overlay, focus trap and Escape handling.",
    keywords: ["modal", "popup", "overlay", "window"],
  },
  {
    slug: "alert-dialog",
    name: "AlertDialog",
    category: "Overlays",
    phase: "P1",
    description: "Confirmation modal for destructive or irreversible actions.",
    keywords: ["confirm", "modal", "delete", "warning"],
  },
  {
    slug: "dropdown-menu",
    name: "DropdownMenu",
    category: "Overlays",
    phase: "P1",
    description: "Contextual menu with checkbox, radio, submenu and shortcut support.",
    keywords: ["menu", "actions", "context", "submenu"],
  },
  {
    slug: "popover",
    name: "Popover",
    category: "Overlays",
    phase: "P1",
    description: "Anchored floating panel for rich, interactive content.",
    keywords: ["floating", "panel", "popper", "anchored"],
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    category: "Overlays",
    phase: "P1",
    description: "Concise hover and focus hint with collision-aware positioning.",
    keywords: ["hint", "hover", "tip", "help"],
  },
  {
    slug: "toast",
    name: "Toast",
    category: "Overlays",
    phase: "P1",
    description: "Stackable, dismissible notifications with actions and swipe support.",
    keywords: ["notification", "snackbar", "message", "alert"],
  },
  {
    slug: "context-menu",
    name: "ContextMenu",
    category: "Overlays",
    phase: "P2",
    description: "Right-click menu with checkbox, radio and submenu items.",
    keywords: ["right-click", "menu", "actions", "submenu"],
  },

  // Navigation
  {
    slug: "tabs",
    name: "Tabs",
    category: "Navigation",
    phase: "P1",
    description: "Organize content into switchable panels with automatic keyboard activation.",
    keywords: ["tab", "panel", "views", "sections"],
  },
  {
    slug: "accordion",
    name: "Accordion",
    category: "Navigation",
    phase: "P1",
    description: "Vertically stacked sections that expand one or many at a time.",
    keywords: ["collapse", "faq", "disclosure", "expand"],
  },
  {
    slug: "command",
    name: "Command",
    category: "Navigation",
    phase: "P1",
    description: "Fast, searchable command menu with keyboard navigation.",
    keywords: ["command palette", "search", "cmdk", "shortcut"],
  },
  {
    slug: "navigation-menu",
    name: "NavigationMenu",
    category: "Navigation",
    phase: "P2",
    description: "Accessible site navigation with animated flyout panels.",
    keywords: ["navbar", "menu", "flyout", "header"],
  },
  {
    slug: "pagination",
    name: "Pagination",
    category: "Navigation",
    phase: "P2",
    description: "Presentational page navigation with ellipses and accessible controls.",
    keywords: ["pages", "pager", "navigation", "list"],
  },

  // Data Display
  {
    slug: "data-table",
    name: "DataTable",
    category: "Data Display",
    phase: "P2",
    description: "Typed data table with sorting, row selection, pagination and loading states.",
    keywords: ["table", "grid", "sort", "filter", "rows"],
  },
  {
    slug: "progress",
    name: "Progress",
    category: "Data Display",
    phase: "P2",
    description: "Determinate and indeterminate progress indicator.",
    keywords: ["loading", "bar", "percentage", "upload"],
  },
  {
    slug: "scroll-area",
    name: "ScrollArea",
    category: "Data Display",
    phase: "P2",
    description: "Custom-styled scroll container with native scrolling behavior.",
    keywords: ["scroll", "overflow", "scrollbar", "container"],
  },
];

export type ComponentSlug = (typeof componentMeta)[number]["slug"];

export function getComponentMeta(slug: string): ComponentMeta | undefined {
  return componentMeta.find((item) => item.slug === slug);
}

export function getComponentsByCategory(category: ComponentCategory): ComponentMeta[] {
  return componentMeta.filter((item) => item.category === category);
}
