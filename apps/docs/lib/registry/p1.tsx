import { AccordionDemo } from "@/components/demos/accordion-demo";
import { AlertDialogDemo } from "@/components/demos/alert-dialog-demo";
import { CommandDemo } from "@/components/demos/command-demo";
import { DialogDemo } from "@/components/demos/dialog-demo";
import { DropdownMenuDemo } from "@/components/demos/dropdown-menu-demo";
import { PopoverDemo } from "@/components/demos/popover-demo";
import { SelectDemo } from "@/components/demos/select-demo";
import { TabsDemo } from "@/components/demos/tabs-demo";
import { ToastDemo } from "@/components/demos/toast-demo";
import { TooltipDemo } from "@/components/demos/tooltip-demo";

import { doc, type ComponentDoc } from "./types";

export const p1Docs: ComponentDoc[] = [
  doc("dialog", {
    preview: DialogDemo,
    previewMinHeight: 260,
    usage:
      "Use Dialog for focused tasks that need the user's attention, such as editing a profile or confirming details. Control it with `open` and `onOpenChange` when the parent needs to react to closing, or leave it uncontrolled with `DialogTrigger`. Every dialog must contain a `DialogTitle` and should include a `DialogDescription`.",
    variants: [
      { name: "Uncontrolled", description: "Use DialogTrigger to open and DialogClose to dismiss." },
      { name: "Controlled", description: "Drive open state from React state for multi-step flows." },
      { name: "showCloseButton={false}", description: "Hide the corner close button when a custom footer is enough." },
      { name: "Nested / custom container", description: "Use PortalContainerProvider or the container prop to choose the portal root." },
    ],
    code: `
"use client";

import { useState } from "react";
import {
  Button, Dialog, DialogClose, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Input, Label,
} from "ylui";

export function DialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Edit profile</Button>
      </DialogTrigger>
      <DialogContent closeLabel="Close dialog">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Update how your name appears across the workspace.</DialogDescription>
        </DialogHeader>

        <form
          className="mt-5 grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
        >
          <div className="grid gap-1.5">
            <Label htmlFor="display-name">Display name</Label>
            <Input id="display-name" defaultValue="Ada Lovelace" />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
`,
    props: [
      {
        part: "Dialog (Root)",
        props: [
          { name: "open", type: "boolean", description: "Controlled open state." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Initial open state when uncontrolled." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when the dialog requests to open or close." },
          { name: "modal", type: "boolean", default: "true", description: "Locks page scroll and makes the rest of the page inert." },
        ],
      },
      {
        part: "DialogTrigger / DialogClose / DialogPortal / DialogOverlay",
        props: [
          { name: "asChild", type: "boolean", default: "false", description: "Merge props onto a child element such as Button." },
          { name: "container", type: "HTMLElement | null", description: "Portal target for DialogPortal; Content uses PortalContainerProvider automatically." },
        ],
      },
      {
        part: "DialogContent",
        props: [
          { name: "showCloseButton", type: "boolean", default: "true", description: "Render the built-in close button in the corner." },
          { name: "closeLabel", type: "string", default: '"Close"', description: "Accessible label for the built-in close button." },
          { name: "container", type: "HTMLElement | null", description: "Portal target. Falls back to PortalContainerProvider, then document.body." },
          { name: "onOpenAutoFocus / onCloseAutoFocus / onEscapeKeyDown", type: "event handlers", description: "Radix focus and keyboard hooks for customizing open and close behavior." },
          { name: "className / ref / ...props", type: "DialogContent props", description: "Customize width, padding and animations; defaults to 480px max width and 12px radius." },
        ],
      },
      {
        part: "DialogHeader / DialogFooter / DialogTitle / DialogDescription",
        props: [
          { name: "className", type: "string", description: "Layout helpers merge with the built-in header, footer and typography styles." },
        ],
      },
    ],
    accessibility: [
      "Requires a `DialogTitle` for an accessible name. Always add a `DialogDescription` or an explicit `aria-describedby`; Radix warns in development if both are missing.",
      "Focus moves into the dialog when it opens, is trapped inside, and returns to the trigger when it closes.",
      "Escape and clicking the overlay both request close, and the built-in close button has the localized `closeLabel`.",
      "Background content is made inert and page scroll is locked while the modal is open.",
    ],
  }),

  doc("alert-dialog", {
    preview: AlertDialogDemo,
    previewMinHeight: 260,
    usage:
      "AlertDialog interrupts the user to confirm a destructive or irreversible action. Unlike Dialog, clicking the overlay does not dismiss it — the user must choose Cancel, confirm, or press Escape. Focus lands on `AlertDialogCancel` by default, which is the safest option.",
    variants: [
      { name: "Destructive confirmation", description: "The default action variant is destructive." },
      { name: "Custom action layout", description: "Pass `variant` or `asChild` to AlertDialogAction and AlertDialogCancel." },
      { name: "Controlled", description: "Use open and onOpenChange when the decision affects other state." },
    ],
    code: `
"use client";

import { useState } from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader,
  AlertDialogTitle, AlertDialogTrigger, Badge, Button,
} from "ylui";

export function DeleteWorkspaceExample() {
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="flex flex-col items-start gap-3">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">Delete workspace</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete workspace?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently deletes acme-production and all 12 projects inside it.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep workspace</AlertDialogCancel>
            <AlertDialogAction onClick={() => setDeleted(true)}>Delete workspace</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {deleted ? <Badge variant="success">Workspace deleted</Badge> : null}
    </div>
  );
}
`,
    props: [
      {
        part: "AlertDialog (Root)",
        props: [
          { name: "open", type: "boolean", description: "Controlled open state." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Initial open state when uncontrolled." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when the dialog requests to open or close." },
        ],
      },
      {
        part: "AlertDialogContent",
        props: [
          { name: "container", type: "HTMLElement | null", description: "Portal target. Falls back to PortalContainerProvider, then document.body." },
          { name: "className", type: "string", description: "Content width defaults to 440px; customize spacing with utilities." },
        ],
      },
      {
        part: "AlertDialogAction",
        props: [
          { name: "variant", type: "Button variant", default: '"destructive"', description: "Button style applied when not using asChild." },
          { name: "asChild", type: "boolean", default: "false", description: "Use your own button as the action." },
          { name: "onClick", type: "(event: MouseEvent) => void", description: "Runs your confirmation logic; the dialog closes afterwards." },
        ],
      },
      {
        part: "AlertDialogCancel",
        props: [
          { name: "variant", type: "Button variant", default: '"outline"', description: "Button style applied when not using asChild." },
          { name: "asChild", type: "boolean", default: "false", description: "Use your own button as the cancel action." },
        ],
      },
      {
        part: "Header / Footer / Title / Description / Trigger / Overlay / Portal",
        props: [
          { name: "...props", type: "Radix primitive props", description: "Forwarded to the matching Radix UI primitive with YLUI classes." },
        ],
      },
    ],
    accessibility: [
      "Renders `role=\"alertdialog\"`; provide a clear question as the title and explain the consequence in the description.",
      "Initial focus goes to `AlertDialogCancel`, reducing the chance of accidental confirmation.",
      "Overlay clicks do not dismiss the dialog. Escape and Cancel both close it without running the action.",
      "Use destructive wording on the action button (for example, “Delete workspace”) rather than a generic “OK”.",
    ],
  }),

  doc("dropdown-menu", {
    preview: DropdownMenuDemo,
    previewMinHeight: 440,
    previewAlign: "start",
    usage:
      "DropdownMenu reveals a list of actions or options from a trigger. Use plain items for one-off commands, checkbox items for toggles and radio groups for a single choice. Checkbox and radio items keep the menu open by default so several options can be changed; pass `closeOnSelect` to close after a selection.",
    variants: [
      { name: "Item", description: "Standard action row with optional shortcut, icon and destructive tone." },
      { name: "CheckboxItem", description: "Toggle row with an indicator. Supports controlled and uncontrolled state." },
      { name: "RadioGroup / RadioItem", description: "Single-choice group with a dot indicator." },
      { name: "Label / Separator / Shortcut", description: "Group headings, dividers and right-aligned keyboard hints." },
      { name: "Sub / SubTrigger / SubContent", description: "Nested submenu opened with hover, click or ArrowRight." },
    ],
    code: `
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  Button, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup,
  DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "ylui";

export function DropdownMenuExample() {
  const [showArchived, setShowArchived] = useState(true);
  const [sort, setSort] = useState("name");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          Project options
          <ChevronDown className="size-3.5" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel>Project</DropdownMenuLabel>
        <DropdownMenuItem>
          Settings
          <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={showArchived}
          onCheckedChange={(checked) => setShowArchived(checked === true)}
        >
          Show archived
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Sort by</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
          <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="updated">Last updated</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete project</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
`,
    props: [
      {
        part: "DropdownMenu (Root)",
        props: [
          { name: "open", type: "boolean", description: "Controlled open state." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Initial open state when uncontrolled." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when the menu opens or closes." },
          { name: "modal", type: "boolean", default: "true", description: "Locks scroll and blocks interaction outside the menu." },
        ],
      },
      {
        part: "DropdownMenuTrigger / DropdownMenuContent",
        props: [
          { name: "asChild (Trigger)", type: "boolean", default: "false", description: "Attach menu behavior to your Button." },
          { name: "container (Content)", type: "HTMLElement | null", description: "Portal target. Falls back to PortalContainerProvider, then document.body." },
          { name: "sideOffset", type: "number", default: "6", description: "Distance between trigger and menu." },
          { name: "side / align / collisionPadding", type: "Radix popper props", description: "Placement and collision handling; collisionPadding defaults to 8." },
        ],
      },
      {
        part: "DropdownMenuItem",
        props: [
          { name: "inset", type: "boolean", default: "false", description: "Align text with items that show an indicator." },
          { name: "variant", type: '"default" | "destructive"', default: '"default"', description: "Destructive rows use the destructive color and tinted highlight." },
          { name: "onSelect", type: "(event: Event) => void", description: "Called when the item is chosen. Call event.preventDefault() to keep the menu open." },
          { name: "disabled", type: "boolean", default: "false", description: "Prevents selection and skips the item during keyboard navigation." },
        ],
      },
      {
        part: "DropdownMenuCheckboxItem",
        props: [
          { name: "checked", type: 'boolean | "indeterminate"', description: "Controlled state." },
          { name: "defaultChecked", type: "boolean", default: "false", description: "Initial state when uncontrolled." },
          { name: "onCheckedChange", type: '(checked: boolean | "indeterminate") => void', description: "Called when the state changes." },
          { name: "closeOnSelect", type: "boolean", default: "false", description: "Close the menu after toggling. Defaults to false for multi-select workflows." },
        ],
      },
      {
        part: "DropdownMenuRadioGroup / DropdownMenuRadioItem",
        props: [
          { name: "value (Group)", type: "string", description: "Controlled selected value." },
          { name: "defaultValue (Group)", type: "string", description: "Initial selected value when uncontrolled." },
          { name: "onValueChange (Group)", type: "(value: string) => void", description: "Called when the selected radio changes." },
          { name: "value (Item)", type: "string", required: true, description: "Value represented by this radio item." },
          { name: "closeOnSelect (Item)", type: "boolean", default: "false", description: "Close the menu after selecting." },
        ],
      },
      {
        part: "Sub components, Label, Separator, Shortcut",
        props: [
          { name: "inset (SubTrigger / Label)", type: "boolean", default: "false", description: "Indent to align with indicator rows." },
          { name: "container (SubContent)", type: "HTMLElement | null", description: "Portal target for the nested panel." },
          { name: "DropdownMenuShortcut", type: "span props", description: "Right-aligned keyboard hint with muted monospace styling." },
        ],
      },
    ],
    accessibility: [
      "The trigger receives `aria-haspopup=\"menu\"` and `aria-expanded`; the list uses `role=\"menu\"` with menuitem, menuitemcheckbox and menuitemradio roles.",
      "Enter, Space or ArrowDown opens the menu and focuses the first enabled item. Arrow keys move between items, wrapping around, and Escape closes and returns focus to the trigger.",
      "Type a letter to jump to an item starting with that character. Disabled items are announced but skipped.",
      "Submenus open with ArrowRight, hover or click; ArrowLeft or Escape closes the submenu and returns focus to its trigger.",
    ],
  }),

  doc("select", {
    preview: SelectDemo,
    previewMinHeight: 400,
    previewAlign: "start",
    usage:
      "Select lets users choose one option from a list. It supports grouped options, labels, separators, scrolling and typeahead. Use it when there are more than a few choices and the selected value should stay compact; use RadioGroup when all options should be visible.",
    variants: [
      { name: "Default", description: "Controlled or uncontrolled single selection with a placeholder." },
      { name: "Grouped", description: "Use SelectGroup, SelectLabel and SelectSeparator to structure long lists." },
      { name: "Sizes", description: "Trigger heights of 32px, 36px and 40px via size." },
      { name: "Disabled / invalid", description: "Disable the whole control or show an error state on the trigger." },
    ],
    code: `
"use client";

import { useState } from "react";
import {
  Label, Select, SelectContent, SelectGroup, SelectItem, SelectLabel,
  SelectSeparator, SelectTrigger, SelectValue,
} from "ylui";

export function SelectExample() {
  const [framework, setFramework] = useState("next");

  return (
    <div className="grid w-64 gap-2">
      <Label htmlFor="framework">Framework</Label>
      <Select value={framework} onValueChange={setFramework}>
        <SelectTrigger id="framework">
          <SelectValue placeholder="Choose a framework" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>React</SelectLabel>
            <SelectItem value="next">Next.js</SelectItem>
            <SelectItem value="vite">Vite + React</SelectItem>
            <SelectItem value="remix" disabled>Remix (coming soon)</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Other</SelectLabel>
            <SelectItem value="svelte">SvelteKit</SelectItem>
            <SelectItem value="astro">Astro</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
`,
    props: [
      {
        part: "Select (Root)",
        props: [
          { name: "value / defaultValue", type: "string", description: "Controlled or initial selected value." },
          { name: "onValueChange", type: "(value: string) => void", description: "Called when the selected value changes." },
          { name: "open / defaultOpen / onOpenChange", type: "boolean / handler", description: "Control the open state of the listbox." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables the whole select." },
          { name: "name / required", type: "form props", description: "Identify the field in forms and enable native validation." },
        ],
      },
      {
        part: "SelectTrigger",
        props: [
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Trigger height: 32px, 36px or 40px." },
          { name: "invalid", type: "boolean", default: "false", description: "Sets aria-invalid and applies error styling." },
          { name: "disabled", type: "boolean", default: "false", description: "Prevents opening the select." },
          { name: "className / id / ref", type: "button props", description: "Connect a Label through id and style the trigger as needed." },
        ],
      },
      {
        part: "SelectContent / SelectItem / SelectValue",
        props: [
          { name: "container (Content)", type: "HTMLElement | null", description: "Portal target. Defaults to PortalContainerProvider, then document.body." },
          { name: "position / sideOffset / collisionPadding", type: "Radix select props", default: '"popper", 6, 8', description: "Floating placement; the trigger width is matched automatically." },
          { name: "value (Item)", type: "string", required: true, description: "Value reported when the option is selected." },
          { name: "disabled (Item)", type: "boolean", default: "false", description: "Prevent selecting this option." },
          { name: "textValue (Item)", type: "string", description: "Optional plain-text value for typeahead when children are not plain text." },
          { name: "placeholder (Value)", type: "string", description: "Shown when no value is selected." },
        ],
      },
    ],
    accessibility: [
      "The trigger is a combobox with `aria-expanded` and `aria-controls`; the popup is a listbox of options with `aria-selected`.",
      "Enter, Space or ArrowDown opens the list. Arrow keys move the highlight, typeahead jumps to matching options, Enter selects and Escape closes.",
      "When opened with the keyboard, focus moves to the selected option (or the first option). Closing returns focus to the trigger.",
      "Disabled options use `aria-disabled` and are skipped during keyboard navigation.",
    ],
  }),

  doc("popover", {
    preview: PopoverDemo,
    previewMinHeight: 360,
    previewAlign: "start",
    usage:
      "Popover displays rich, interactive content next to a trigger: forms, filters, color pickers or extra details. Unlike Tooltip, its content can receive focus and pointer input. Give the content an accessible name with `aria-label` or `aria-labelledby`.",
    variants: [
      { name: "Uncontrolled", description: "Open and close through PopoverTrigger." },
      { name: "Controlled", description: "Manage open state for coordinated interactions." },
      { name: "Placement", description: "Use side, align and sideOffset to position the panel; collision handling keeps it on screen." },
      { name: "PopoverAnchor / PopoverClose", description: "Anchor to a different element or close from inside the panel." },
    ],
    code: `
"use client";

import { useState } from "react";
import {
  Button, Input, Label, Popover, PopoverClose, PopoverContent,
  PopoverTrigger,
} from "ylui";

export function PopoverExample() {
  const [open, setOpen] = useState(false);
  const [width, setWidth] = useState("320");
  const [height, setHeight] = useState("180");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">Canvas size</Button>
      </PopoverTrigger>
      <PopoverContent align="start" aria-label="Canvas size" className="w-72">
        <div className="grid gap-3">
          <p className="text-sm font-semibold">Canvas size</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="popover-width">Width</Label>
              <Input id="popover-width" value={width} onChange={(event) => setWidth(event.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="popover-height">Height</Label>
              <Input id="popover-height" value={height} onChange={(event) => setHeight(event.target.value)} />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <PopoverClose asChild>
              <Button variant="ghost" size="sm">Cancel</Button>
            </PopoverClose>
            <Button size="sm" onClick={() => setOpen(false)}>Apply</Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
`,
    props: [
      {
        part: "Popover (Root)",
        props: [
          { name: "open", type: "boolean", description: "Controlled open state." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Initial open state when uncontrolled." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when the popover requests to open or close." },
          { name: "modal", type: "boolean", default: "false", description: "When true, locks page scroll and makes outside content inert." },
        ],
      },
      {
        part: "PopoverTrigger / PopoverAnchor / PopoverClose",
        props: [
          { name: "asChild", type: "boolean", default: "false", description: "Merge behavior onto a child element." },
          { name: "PopoverAnchor", type: "component", description: "Positions the panel against a different element than the trigger." },
        ],
      },
      {
        part: "PopoverContent",
        props: [
          { name: "container", type: "HTMLElement | null", description: "Portal target. Falls back to PortalContainerProvider, then document.body." },
          { name: "side / align / sideOffset", type: "Radix popper props", default: 'align "center", sideOffset 6', description: "Placement relative to the trigger." },
          { name: "collisionPadding", type: "number", default: "8", description: "Padding kept from viewport edges when flipping or shifting." },
          { name: "role", type: "string", default: '"dialog"', description: "ARIA role of the panel. Supply aria-label or aria-labelledby for an accessible name." },
          { name: "className", type: "string", description: "Width defaults to 288px and padding to 16px; override with utilities." },
        ],
      },
    ],
    accessibility: [
      "Content renders with `role=\"dialog\"`; provide `aria-label` or `aria-labelledby` so the panel has a name.",
      "Escape closes the popover and returns focus to the trigger; clicking outside also closes it.",
      "Focus can move freely into form controls inside the panel. Use `modal` when outside content must be blocked.",
      "Do not place essential information only in a popover; it is dismissible and not always discovered.",
    ],
  }),

  doc("tooltip", {
    preview: TooltipDemo,
    previewMinHeight: 280,
    usage:
      "Tooltip shows a short, non-interactive hint on hover or keyboard focus. Wrap your app once in `TooltipProvider` and compose `Tooltip`, `TooltipTrigger` and `TooltipContent`. Tooltips supplement an accessible name; they never replace one.",
    variants: [
      { name: "Placement", description: "Set side, align and sideOffset on TooltipContent; collisions flip automatically." },
      { name: "Delays", description: "Control delayDuration and skipDelayDuration on TooltipProvider or a single Tooltip." },
      { name: "Rich content", description: "TooltipContent accepts ReactNode, such as a label with a keyboard shortcut." },
    ],
    code: `
import { Copy, Download, Share2 } from "lucide-react";
import {
  Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from "ylui";

const actions = [
  { label: "Copy link", icon: Copy },
  { label: "Download file", icon: Download },
  { label: "Share with team", icon: Share2 },
];

export function TooltipExample() {
  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex items-center gap-1">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Tooltip key={action.label}>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={action.label}>
                  <Icon className="size-4" aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>{action.label}</TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
`,
    props: [
      {
        part: "TooltipProvider",
        props: [
          { name: "delayDuration", type: "number", default: "700", description: "Milliseconds before a tooltip opens. 200–300ms feels responsive." },
          { name: "skipDelayDuration", type: "number", default: "300", description: "Window in which moving between triggers opens instantly." },
          { name: "disableHoverableContent", type: "boolean", default: "false", description: "Prevent the pointer from moving into the tooltip without closing it." },
        ],
      },
      {
        part: "Tooltip (Root) / TooltipTrigger",
        props: [
          { name: "open / defaultOpen / onOpenChange", type: "boolean / handler", description: "Control or observe a single tooltip." },
          { name: "delayDuration", type: "number", description: "Override the provider delay for this tooltip." },
          { name: "asChild (Trigger)", type: "boolean", default: "false", description: "Attach hover and focus handlers to a Button or other focusable element." },
        ],
      },
      {
        part: "TooltipContent",
        props: [
          { name: "container", type: "HTMLElement | null", description: "Portal target. Defaults to PortalContainerProvider, then document.body." },
          { name: "side / align / sideOffset", type: "Radix popper props", default: "sideOffset 6", description: "Placement relative to the trigger, with collision flipping." },
          { name: "collisionPadding", type: "number", default: "8", description: "Minimum distance from viewport edges." },
        ],
      },
    ],
    accessibility: [
      "The trigger is linked to the tooltip with `aria-describedby`, so screen readers announce the hint without changing the trigger's name.",
      "Tooltips open on keyboard focus as well as hover; Escape dismisses the active tooltip without moving focus.",
      "Keep content short and plain. Do not put links, buttons or other interactive elements inside a tooltip.",
      "Always keep an accessible name on the trigger (for example `aria-label` for icon buttons); the tooltip is supplementary.",
    ],
  }),

  doc("tabs", {
    preview: TabsDemo,
    previewMinHeight: 360,
    usage:
      "Tabs organize related content into panels shown one at a time. Use `TabsList`, `TabsTrigger` and `TabsContent` with matching `value` props. Tabs work well for settings and previews; avoid them when users need to compare panels side by side.",
    variants: [
      { name: "Horizontal", description: "Default segmented tab bar above the panel." },
      { name: "Vertical", description: "Set orientation=\"vertical\" on Tabs and style TabsList as a column." },
      { name: "Disabled", description: "Disable an individual trigger while leaving its panel addressable programmatically." },
      { name: "Controlled", description: "Use value and onValueChange to coordinate tabs with other UI." },
    ],
    code: `
"use client";

import { useState } from "react";
import { Input, Label, Tabs, TabsContent, TabsList, TabsTrigger } from "ylui";

export function TabsExample() {
  const [name, setName] = useState("YLUI Studio");

  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList aria-label="Workspace settings">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
        <TabsTrigger value="audit" disabled>Audit log</TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <div className="grid gap-1.5 rounded-lg border border-border bg-surface p-4">
          <Label htmlFor="workspace-name">Workspace name</Label>
          <Input id="workspace-name" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
      </TabsContent>
      <TabsContent value="members">Members panel</TabsContent>
      <TabsContent value="billing">Billing panel</TabsContent>
    </Tabs>
  );
}
`,
    props: [
      {
        part: "Tabs (Root)",
        props: [
          { name: "value / defaultValue", type: "string", description: "Controlled or initial active tab value." },
          { name: "onValueChange", type: "(value: string) => void", description: "Called when the active tab changes." },
          { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Arrow-key axis and aria-orientation." },
          { name: "activationMode", type: '"automatic" | "manual"', default: '"automatic"', description: "Whether arrow-key focus activates a tab immediately or requires Enter/Space." },
        ],
      },
      {
        part: "TabsList / TabsTrigger / TabsContent",
        props: [
          { name: "value (Trigger / Content)", type: "string", required: true, description: "Links a trigger with its panel." },
          { name: "disabled (Trigger)", type: "boolean", default: "false", description: "Prevents activating this tab." },
          { name: "forceMount (Content)", type: "boolean", default: "false", description: "Keep inactive panels mounted and hidden by Radix." },
          { name: "className / ref", type: "native props", description: "Style each part and access the underlying element." },
        ],
      },
    ],
    accessibility: [
      "The tab list is labeled through `aria-label` or `aria-labelledby`; each trigger uses `role=\"tab\"` with `aria-selected` and `aria-controls`.",
      "Left and Right arrows (Up/Down for vertical tabs) move between enabled tabs, wrapping at the ends. Home and End jump to the first and last tab.",
      "In automatic activation mode, moving focus selects the tab and shows its panel. The active panel receives `role=\"tabpanel\"` and is labelled by its trigger.",
      "Inactive panels are unmounted by default and disabled triggers are skipped during keyboard navigation.",
    ],
  }),

  doc("toast", {
    preview: ToastDemo,
    previewMinHeight: 400,
    usage:
      "Toast announces the result of an action without blocking the page. Wrap your app in `ToastProvider` and call `useToast()` to enqueue notifications. Toasts support titles, descriptions, four status tones, a single action, auto-dismiss and swipe-to-dismiss; they pause while hovered or focused.",
    variants: [
      { name: "default", description: "Neutral notification without an icon." },
      { name: "success / error / warning / info", description: "Status tones with matching icons and accent colors." },
      { name: "Action", description: "Add one action button such as Undo or View details." },
      { name: "Duration / swipe", description: "Per-toast duration; swipe direction configured on the provider." },
    ],
    code: `
"use client";

import { Button, ToastProvider, useToast } from "ylui";

function Demo() {
  const { toast } = useToast();

  return (
    <Button
      onClick={() =>
        toast({
          title: "Invitation sent",
          description: "ada@acme.com will receive an email shortly.",
          action: { label: "Undo", onClick: () => console.log("Undo") },
        })
      }
    >
      Send invitation
    </Button>
  );
}

export function ToastExample() {
  return (
    <ToastProvider duration={5000} maxToasts={4}>
      <Demo />
    </ToastProvider>
  );
}
`,
    props: [
      {
        part: "ToastProvider",
        props: [
          { name: "children", type: "ReactNode", required: true, description: "Your application tree. The provider renders the toast viewport automatically." },
          { name: "duration", type: "number", default: "5000", description: "Default auto-dismiss delay in milliseconds." },
          { name: "maxToasts", type: "number", default: "4", description: "Maximum visible toasts; the oldest is dropped first." },
          { name: "swipeDirection", type: '"right" | "left" | "up" | "down"', default: '"right"', description: "Direction used to swipe a toast away." },
          { name: "closeLabel", type: "string", default: '"Close"', description: "Accessible label for the built-in close button." },
          { name: "viewportLabel", type: "string", default: '"Notifications"', description: "Accessible label for the viewport region." },
        ],
      },
      {
        part: "useToast()",
        props: [
          { name: "toast(options)", type: "(options: ToastOptions) => string", description: "Enqueue a toast and receive its generated id." },
          { name: "dismiss(id?)", type: "(id?: string) => void", description: "Dismiss one toast by id, or all active toasts when omitted." },
        ],
      },
      {
        part: "ToastOptions",
        props: [
          { name: "title", type: "string", required: true, description: "Short, scannable summary." },
          { name: "description", type: "string", description: "Optional supporting sentence." },
          { name: "variant", type: '"default" | "success" | "error" | "warning" | "info"', default: '"default"', description: "Visual tone and icon." },
          { name: "duration", type: "number", description: "Override the provider duration for this toast." },
          { name: "action", type: "{ label: string; onClick?: () => void; altText?: string }", description: "Optional single action. The toast dismisses after the action runs." },
        ],
      },
    ],
    accessibility: [
      "Toasts render in a labeled viewport region and are announced politely without stealing focus from the user's current task.",
      "Close buttons and actions are keyboard reachable, and auto-dismiss timers pause while the toast is hovered or focused.",
      "Never put essential or time-sensitive information exclusively in a toast; it disappears automatically.",
      "Use the action's `altText` when its visible label would be ambiguous out of context (for example, two different “View” buttons).",
    ],
  }),

  doc("accordion", {
    preview: AccordionDemo,
    previewMinHeight: 360,
    usage:
      "Accordion stacks collapsible sections to reveal details on demand. Set `type=\"single\"` to keep one section open, adding `collapsible` so it can close completely, or `type=\"multiple\"` to allow several open sections. Use `value`/`onValueChange` for controlled state.",
    variants: [
      { name: 'type="single"', description: "Only one item can be open at a time." },
      { name: 'type="single" collapsible', description: "Allows closing the open item." },
      { name: 'type="multiple"', description: "Several items can be open at once; value is a string array." },
      { name: "Disabled item", description: "Useful for unavailable sections; skipped by keyboard navigation." },
    ],
    code: `
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "ylui";

export function AccordionExample() {
  return (
    <Accordion type="single" collapsible defaultValue="styles" className="w-full max-w-lg">
      <AccordionItem value="styles">
        <AccordionTrigger>Do I need Tailwind CSS to use it?</AccordionTrigger>
        <AccordionContent>
          No. Import ylui/styles.css once and every component is fully styled.
          Tailwind CSS is optional and works alongside YLUI because component
          styles live in the components cascade layer.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="next">
        <AccordionTrigger>Does it work with the Next.js App Router?</AccordionTrigger>
        <AccordionContent>
          Yes. Static components can render in Server Components, while
          interactive components declare their own client boundaries.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
`,
    props: [
      {
        part: "Accordion (Root)",
        props: [
          { name: "type", type: '"single" | "multiple"', required: true, description: "Whether one or several items may be open." },
          { name: "collapsible", type: "boolean", default: "false", description: "In single mode, allows closing the open item." },
          { name: "value / defaultValue", type: "string | string[]", description: "Controlled or initial open item value(s)." },
          { name: "onValueChange", type: "(value: string | string[]) => void", description: "Called when the open item(s) change." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables all items." },
        ],
      },
      {
        part: "AccordionItem / AccordionTrigger / AccordionContent",
        props: [
          { name: "value (Item)", type: "string", required: true, description: "Unique identifier for the section." },
          { name: "disabled (Item)", type: "boolean", default: "false", description: "Prevents toggling this section." },
          { name: "AccordionHeader", type: "component", description: "Wraps each trigger in a heading element for document structure." },
          { name: "AccordionContent", type: "component", description: "Animated panel with built-in height transition and reduced-motion support." },
        ],
      },
    ],
    accessibility: [
      "Each trigger is a button with `aria-expanded` and `aria-controls`; the panel is labelled by its trigger.",
      "Enter and Space toggle the focused item. ArrowDown and ArrowUp move between triggers, Home/End jump to the first and last, and disabled items are skipped.",
      "Keep the trigger text descriptive and concise; users navigate by scanning the list of questions or section headings.",
      "The open/close animation uses the measured content height and is disabled when the user prefers reduced motion.",
    ],
  }),

  doc("command", {
    preview: CommandDemo,
    previewMinHeight: 500,
    previewAlign: "start",
    usage:
      "Command is a searchable command menu built on cmdk. Compose it with `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup` and `CommandItem`. Filtering, sorting, selection and keyboard navigation work out of the box, making it ideal for command palettes and searchable pickers.",
    variants: [
      { name: "Inline", description: "Embed the menu in a page, popover or dialog." },
      { name: "Grouped", description: "Use CommandGroup headings and CommandSeparator to organize results." },
      { name: "Custom filter", description: "Pass filter and shouldFilter={false} for server-side or custom matching." },
      { name: "Loading", description: "Render CommandLoading while async options are fetched." },
    ],
    code: `
"use client";

import { useState } from "react";
import { Calendar, CreditCard, Search, Settings } from "lucide-react";
import {
  Command, CommandEmpty, CommandGroup, CommandInput, CommandItem,
  CommandList, CommandSeparator, CommandShortcut,
} from "ylui";

export function CommandExample() {
  const [selected, setSelected] = useState("Nothing selected yet");

  return (
    <Command label="Quick actions" className="max-w-lg">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No matching commands.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem value="Calendar" keywords={["schedule", "events"]} onSelect={setSelected}>
            <Calendar aria-hidden="true" />
            Calendar
            <CommandShortcut>G C</CommandShortcut>
          </CommandItem>
          <CommandItem value="Search documentation" keywords={["docs", "help"]} onSelect={setSelected}>
            <Search aria-hidden="true" />
            Search documentation
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Account">
          <CommandItem value="Billing" onSelect={setSelected}>
            <CreditCard aria-hidden="true" />
            Billing
          </CommandItem>
          <CommandItem value="Settings" onSelect={setSelected}>
            <Settings aria-hidden="true" />
            Settings
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <p className="px-3 py-2 text-xs text-muted-foreground">Selected: {selected}</p>
    </Command>
  );
}
`,
    props: [
      {
        part: "Command (Root)",
        props: [
          { name: "label", type: "string", description: "Accessible label announced for the command menu and its input." },
          { name: "shouldFilter", type: "boolean", default: "true", description: "Disable built-in filtering when you filter items yourself." },
          { name: "filter", type: "(value, search, keywords) => number", description: "Custom scoring function returning 0–1." },
          { name: "loop", type: "boolean", default: "false", description: "Wrap keyboard navigation at the start and end of the list." },
          { name: "value / defaultValue / onValueChange", type: "string / handler", description: "Control the highlighted item." },
          { name: "vimBindings", type: "boolean", default: "true", description: "Enable Ctrl+N/J/P/K navigation shortcuts." },
        ],
      },
      {
        part: "CommandInput / CommandList / CommandEmpty",
        props: [
          { name: "placeholder / value / onValueChange (Input)", type: "native input props", description: "Search text; supports controlled and uncontrolled modes." },
          { name: "label (List)", type: "string", default: '"Suggestions"', description: "Accessible label for the listbox." },
          { name: "CommandEmpty", type: "component", description: "Rendered only when no items match the current search." },
        ],
      },
      {
        part: "CommandGroup / CommandItem / CommandSeparator / CommandShortcut",
        props: [
          { name: "heading (Group)", type: "ReactNode", description: "Optional group heading shown above its items." },
          { name: "value (Item)", type: "string", description: "Unique value used for filtering and passed to onSelect. Defaults to text content." },
          { name: "keywords (Item)", type: "string[]", description: "Extra terms that should match this item during filtering." },
          { name: "onSelect (Item)", type: "(value: string) => void", description: "Called when the item is clicked, tapped or activated with Enter." },
          { name: "disabled (Item)", type: "boolean", default: "false", description: "Prevents selection and skips the item during keyboard navigation." },
          { name: "CommandShortcut", type: "span props", description: "Right-aligned keyboard hint for an item." },
        ],
      },
    ],
    accessibility: [
      "The search input uses the combobox pattern with `aria-expanded`, `aria-controls` and `aria-activedescendant` so screen readers announce the highlighted option.",
      "ArrowUp and ArrowDown (plus Ctrl+N/J/P/K) move the active item, Home/End jump to the ends, and Enter selects the highlighted item.",
      "The list is labeled through the Root `label` or the List `label` prop; the empty state is announced when no items match.",
      "Disabled items use `aria-disabled` and cannot be selected by pointer or keyboard.",
    ],
  }),
];
