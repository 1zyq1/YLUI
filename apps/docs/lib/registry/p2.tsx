import { CalendarDemo } from "@/components/demos/calendar-demo";
import { ComboboxDemo } from "@/components/demos/combobox-demo";
import { ContextMenuDemo } from "@/components/demos/context-menu-demo";
import { DataTableDemo } from "@/components/demos/data-table-demo";
import { DatePickerDemo } from "@/components/demos/date-picker-demo";
import { NavigationMenuDemo } from "@/components/demos/navigation-menu-demo";
import { PaginationDemo } from "@/components/demos/pagination-demo";
import { ProgressDemo } from "@/components/demos/progress-demo";
import { ScrollAreaDemo } from "@/components/demos/scroll-area-demo";
import { SliderDemo } from "@/components/demos/slider-demo";

import { doc, type ComponentDoc } from "./types";

export const p2Docs: ComponentDoc[] = [
  doc("data-table", {
    preview: DataTableDemo,
    previewMinHeight: 480,
    usage:
      "DataTable renders typed tabular data with optional sorting, row selection, pagination and loading states. Sorting cycles through ascending, descending and unsorted; null values always sort last. In paginated mode the header checkbox selects rows on the current page while selections from other pages are preserved.",
    variants: [
      { name: "Sortable columns", description: "Mark columns as sortable, optionally providing sortValue and defaultSortDirection." },
      { name: "Row selection", description: "Enable checkboxes with selectable; control selection or start from defaultSelectedRowIds." },
      { name: "Pagination", description: "Enable pagination with pageSize and optional controlled page state." },
      { name: "Loading", description: "Show structured skeleton rows while keeping headers visible and actions disabled." },
      { name: "Empty & sticky", description: "Custom empty state, captions and sticky headers for long tables." },
    ],
    code: `
"use client";

import { Badge, DataTable, type DataTableColumn } from "ylui";

interface Deployment {
  id: string;
  project: string;
  status: "Ready" | "Building" | "Failed";
  duration: number;
}

const deployments: Deployment[] = [
  { id: "dep_1", project: "web-app", status: "Ready", duration: 42 },
  { id: "dep_2", project: "docs-site", status: "Building", duration: 18 },
  { id: "dep_3", project: "api-gateway", status: "Ready", duration: 67 },
  { id: "dep_4", project: "web-app", status: "Failed", duration: 9 },
  { id: "dep_5", project: "mobile-api", status: "Ready", duration: 31 },
];

const columns: DataTableColumn<Deployment>[] = [
  { id: "project", header: "Project", cell: (row) => row.project, sortable: true },
  {
    id: "status",
    header: "Status",
    cell: (row) => (
      <Badge variant={row.status === "Ready" ? "success" : row.status === "Building" ? "warning" : "destructive"} size="sm">
        {row.status}
      </Badge>
    ),
  },
  {
    id: "duration",
    header: "Duration",
    cell: (row) => row.duration + "s",
    sortable: true,
    align: "right",
  },
];

export function DataTableExample() {
  return (
    <DataTable
      data={deployments}
      columns={columns}
      getRowId={(row) => row.id}
      selectable
      pagination
      pageSize={3}
      defaultSort={{ columnId: "project", direction: "asc" }}
      caption="Recent deployments"
    />
  );
}
`,
    props: [
      {
        part: "DataTable",
        props: [
          { name: "data", type: "readonly TData[]", required: true, description: "Rows to display." },
          { name: "columns", type: "readonly DataTableColumn<TData>[]", required: true, description: "Column definitions." },
          { name: "getRowId", type: "(row: TData, index: number) => string", default: "row index", description: "Stable row id used for keys and selection. Provide one for reliable selection across sorting and data updates." },
          { name: "caption", type: "string", description: "Accessible table caption, rendered visibly above the header." },
          { name: "emptyMessage", type: "ReactNode", default: '"No results."', description: "Content shown when there are no rows." },
          { name: "loading", type: "boolean", default: "false", description: "Render skeleton rows and set aria-busy on the table." },
          { name: "loadingRows", type: "number", default: "5", description: "Number of skeleton rows while loading." },
          { name: "stickyHeader", type: "boolean", default: "false", description: "Keep the header visible while the table container scrolls vertically." },
          { name: "sort / defaultSort", type: '{ columnId: string; direction: "asc" | "desc" } | null', description: "Controlled or initial sort state. Use null for unsorted." },
          { name: "onSortChange", type: "(sort: DataTableSortState | null) => void", description: "Called when a sortable header cycles the sort state." },
          { name: "selectable", type: "boolean", default: "false", description: "Show row checkboxes and a page-level select-all checkbox." },
          { name: "selectedRowIds / defaultSelectedRowIds", type: "ReadonlySet<string> / Iterable<string>", description: "Controlled or initial selection." },
          { name: "onSelectionChange", type: "(selectedRowIds: Set<string>) => void", description: "Called with the next selection set." },
          { name: "pagination", type: "boolean", default: "false", description: "Enable the pagination footer." },
          { name: "pageSize", type: "number", default: "10", description: "Rows shown per page." },
          { name: "page / defaultPage / onPageChange", type: "number / handler", default: "1", description: "Control or observe the current 1-based page." },
          { name: "className", type: "string", description: "Extra classes for the root container." },
        ],
      },
      {
        part: "DataTableColumn<TData>",
        props: [
          { name: "id", type: "string", required: true, description: "Unique column id; also used to read the default sort field." },
          { name: "header", type: "ReactNode", required: true, description: "Header content; wrapped in a sort button when sortable." },
          { name: "cell", type: "(row: TData, rowIndex: number) => ReactNode", required: true, description: "Renders the cell content." },
          { name: "sortable", type: "boolean", default: "false", description: "Enable the accessible sort button and aria-sort for this column." },
          { name: "defaultSortDirection", type: '"asc" | "desc"', default: '"asc"', description: "First direction when this column becomes active." },
          { name: "sortValue", type: "(row: TData) => string | number | Date | null | undefined", description: "Derive a sortable value. Defaults to row[id] when it is a string, number or Date." },
          { name: "align", type: '"left" | "center" | "right"', default: '"left"', description: "Text alignment for header and body cells." },
          { name: "width", type: "string | number", description: "Optional column width; numbers are treated as pixels." },
          { name: "className / headerClassName", type: "string", description: "Extra classes for body cells or the header cell." },
        ],
      },
    ],
    accessibility: [
      "Uses a native `<table>` with `<th scope=\"col\">`, a caption when provided, and `aria-sort` on the actively sorted column.",
      "Sort buttons are real buttons with accessible names from the column header; sorting works with Enter and Space.",
      "Selection checkboxes are labeled per row (“Select row {id}”) and the header checkbox exposes the mixed state for partial page selection.",
      "Loading tables set `aria-busy=\"true\"` and skeleton rows are hidden from assistive technology.",
    ],
  }),

  doc("date-picker", {
    preview: DatePickerDemo,
    previewMinHeight: 520,
    previewAlign: "start",
    usage:
      "DatePicker combines a trigger button with a Popover calendar. Use it when users pick a single date and you want limits, disabled dates and locale-aware formatting. For inline scheduling layouts, use Calendar directly. Dates are local-time `Date` objects; hidden form values use the `YYYY-MM-DD` format.",
    variants: [
      { name: "Controlled", description: "Pass value and onChange for full control." },
      { name: "Uncontrolled", description: "Start from defaultValue and let DatePicker manage its own state." },
      { name: "Clearable", description: "Adds a clear button that emits null and returns focus to the trigger." },
      { name: "Limits", description: "Restrict selection with minDate, maxDate and disabledDates." },
      { name: "Sizes & alignment", description: "sm, md and lg triggers; align the calendar to the start, center or end." },
    ],
    code: `
"use client";

import { useState } from "react";
import { DatePicker, Label } from "ylui";

export function DatePickerExample() {
  const [start, setStart] = useState<Date | null>(new Date(2026, 0, 15));
  const [due, setDue] = useState<Date | null>(new Date(2026, 0, 22));

  return (
    <div className="grid max-w-xl gap-5 sm:grid-cols-2">
      <div className="grid gap-1.5">
        <Label htmlFor="start-date">Start date</Label>
        <DatePicker
          id="start-date"
          value={start}
          onChange={setStart}
          clearable
          placeholder="Pick a start date"
        />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="due-date">Due date</Label>
        <DatePicker
          id="due-date"
          value={due}
          onChange={setDue}
          minDate={start ?? undefined}
          clearable
          align="end"
        />
      </div>
    </div>
  );
}
`,
    props: [
      {
        part: "DatePicker",
        props: [
          { name: "value / defaultValue", type: "Date | null", default: "null", description: "Controlled or initial selected date." },
          { name: "onChange", type: "(date: Date | null) => void", description: "Called with the selected date, or null when cleared." },
          { name: "open / defaultOpen / onOpenChange", type: "boolean / handler", default: "false", description: "Control or observe the popover." },
          { name: "placeholder", type: "string", default: '"Pick a date"', description: "Text shown when no date is selected." },
          { name: "disabled", type: "boolean", default: "false", description: "Disable the trigger and prevent opening." },
          { name: "invalid", type: "boolean", default: "false", description: "Marks the trigger invalid and applies error styling." },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Trigger height: 32px, 36px or 40px." },
          { name: "clearable / clearLabel", type: "boolean / string", default: 'false / "Clear date"', description: "Show a clear button and customize its accessible label." },
          { name: "minDate / maxDate", type: "Date", description: "Earliest and latest selectable days (inclusive)." },
          { name: "disabledDates", type: "(date: Date) => boolean", description: "Return true to disable a specific day." },
          { name: "weekStartsOn", type: "0 | 1 | 2 | 3 | 4 | 5 | 6", default: "1", description: "First day of the week; 0 is Sunday, 1 is Monday." },
          { name: "locale", type: "string", default: '"en-US"', description: "BCP 47 locale for trigger text and calendar labels." },
          { name: "showOutsideDays", type: "boolean", default: "true", description: "Show days from adjacent months in the grid." },
          { name: "format", type: "(date: Date) => string", description: "Custom formatter for the trigger value." },
          { name: "name", type: "string", description: "Renders a hidden input with the YYYY-MM-DD value for form submission." },
          { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "Popover alignment relative to the trigger." },
          { name: "id / aria-label / aria-describedby / aria-invalid", type: "native props", description: "Forwarded to the trigger button. Connect Label through id." },
        ],
      },
    ],
    accessibility: [
      "The trigger is a button with `aria-haspopup=\"dialog\"` and `aria-expanded`; it shows the formatted selected date as its accessible name.",
      "Opening the popover moves focus to the active day in the calendar. Choosing a date closes the popover and returns focus to the trigger.",
      "Keyboard support matches Calendar: arrow keys move by day or week, Home/End jump within the week, PageUp/PageDown change months and Shift changes years.",
      "The selected date is announced as pressed, today as the current date, and disabled days as unavailable.",
    ],
  }),

  doc("calendar", {
    preview: CalendarDemo,
    previewMinHeight: 440,
    usage:
      "Calendar is a standalone, locale-aware month grid for selecting a single date. Use it inline in scheduling pages, side panels or custom pickers. Control `selected` and `month` when the calendar should follow external state, or use `defaultSelected` and `defaultMonth` for uncontrolled usage.",
    variants: [
      { name: "Uncontrolled", description: "Start with defaultSelected and defaultMonth; selection is managed internally." },
      { name: "Controlled", description: "Drive selected, month and handlers from your own state." },
      { name: "Limits", description: "Use minDate, maxDate and the disabled predicate to block days." },
      { name: "Locale", description: "Set locale and weekStartsOn for localized month, weekday and date labels." },
      { name: "Footer", description: "Render selected-date summaries or quick actions below the grid." },
    ],
    code: `
"use client";

import { useState } from "react";
import { Calendar } from "ylui";

export function CalendarExample() {
  const [selected, setSelected] = useState<Date | null>(new Date(2026, 0, 15));

  return (
    <Calendar
      selected={selected}
      onSelect={(date) => setSelected(date ?? null)}
      defaultMonth={new Date(2026, 0, 1)}
      minDate={new Date(2026, 0, 1)}
      footer={
        <>
          <span>Selected date</span>
          <span className="font-medium text-foreground">
            {selected
              ? selected.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
              : "None"}
          </span>
        </>
      }
    />
  );
}
`,
    props: [
      {
        part: "Calendar",
        props: [
          { name: "selected / defaultSelected", type: "Date | null", description: "Controlled or initial selected date." },
          { name: "onSelect", type: "(date: Date | undefined) => void", description: "Called when a day is selected. Choosing a date does not call it with undefined; clear state by passing null to selected." },
          { name: "month / defaultMonth", type: "Date", description: "Controlled or initial visible month; only year and month are used." },
          { name: "onMonthChange", type: "(month: Date) => void", description: "Called with the first day of the month after navigation." },
          { name: "minDate / maxDate", type: "Date", description: "Disable days before minDate or after maxDate and block unreachable navigation." },
          { name: "disabled", type: "(date: Date) => boolean", description: "Return true to disable a specific day." },
          { name: "weekStartsOn", type: "0 | 1 | 2 | 3 | 4 | 5 | 6", default: "1", description: "First weekday; 0 is Sunday and 1 is Monday." },
          { name: "locale", type: "string", default: '"en-US"', description: "BCP 47 locale used for month, weekday and full-date labels." },
          { name: "showOutsideDays", type: "boolean", default: "true", description: "Show adjacent-month days as muted, clickable cells." },
          { name: "footer", type: "ReactNode", description: "Optional content rendered below the grid." },
          { name: "className / ref / ...props", type: "HTMLAttributes<HTMLDivElement>", description: "Native div attributes and ref." },
        ],
      },
    ],
    accessibility: [
      "The table uses `role=\"grid\"` with an accessible name from the visible month heading; weekday headers include their full names for screen readers.",
      "Each day button has a full localized date label (weekday, month, day, year), `aria-pressed` for selection, `aria-current=\"date\"` for today and `aria-disabled` for unavailable days.",
      "Roving tabindex keeps one day in the tab order. Arrow keys move by day or week, Home/End go to the start or end of the week, PageUp/PageDown change month and Shift+PageUp/PageDown change year.",
      "Previous and next month buttons disable when a minDate or maxDate makes that month unreachable. Month changes are announced through a polite live heading.",
    ],
  }),

  doc("combobox", {
    preview: ComboboxDemo,
    previewMinHeight: 440,
    previewAlign: "start",
    usage:
      "Combobox is a searchable single-select built from Popover and Command. Use it when the option list is long enough that typing to filter is faster than scrolling. Options can include descriptions, icons, keywords and disabled states; results filter automatically as the user types.",
    variants: [
      { name: "Default", description: "Button trigger with a searchable list of options." },
      { name: "Clearable", description: "Shows a clear button that emits null and restores focus to the trigger." },
      { name: "Loading", description: "Displays a spinner and loading message instead of options." },
      { name: "Rich options", description: "Each option supports a description, leading icon, extra keywords and disabled state." },
      { name: "Sizes", description: "sm, md and lg triggers match Input heights." },
    ],
    code: `
"use client";

import { useState } from "react";
import { Combobox, type ComboboxOption } from "ylui";

const frameworks: ComboboxOption[] = [
  { value: "next", label: "Next.js", description: "The React framework for the web", keywords: ["react"] },
  { value: "vite", label: "Vite", description: "Next generation frontend tooling", keywords: ["react"] },
  { value: "remix", label: "Remix", description: "Full stack web framework", keywords: ["react"] },
  { value: "svelte", label: "SvelteKit", description: "Web development, streamlined" },
  { value: "solid", label: "SolidStart", description: "Coming soon", disabled: true },
];

export function ComboboxExample() {
  const [framework, setFramework] = useState<string | null>("next");

  return (
    <div className="grid w-72 gap-2">
      <Combobox
        aria-label="Framework"
        options={frameworks}
        value={framework}
        onValueChange={setFramework}
        placeholder="Select a framework"
        searchPlaceholder="Search frameworks…"
        emptyMessage="No frameworks found."
        clearable
      />
      <p className="text-xs text-muted-foreground">Selected: {framework ?? "None"}</p>
    </div>
  );
}
`,
    props: [
      {
        part: "Combobox",
        props: [
          { name: "options", type: "ComboboxOption[]", required: true, description: "Options to display and filter." },
          { name: "value / defaultValue", type: "string | null", default: "null", description: "Controlled or initial selected option value." },
          { name: "onValueChange", type: "(value: string | null) => void", description: "Called with the selected value, or null when cleared." },
          { name: "open / defaultOpen / onOpenChange", type: "boolean / handler", default: "false", description: "Control or observe the popover." },
          { name: "placeholder", type: "string", default: '"Select an option"', description: "Text shown when nothing is selected." },
          { name: "searchPlaceholder", type: "string", default: '"Search…"', description: "Placeholder and accessible name of the search input." },
          { name: "emptyMessage", type: "string", default: '"No results found."', description: "Shown when no option matches the search." },
          { name: "loading / loadingMessage", type: "boolean / string", default: 'false / "Loading options…"', description: "Show a loading spinner instead of options." },
          { name: "dialogLabel", type: "string", default: '"Choose an option"', description: "Accessible name for the popover dialog." },
          { name: "disabled / invalid", type: "boolean", default: "false", description: "Disable the trigger or mark it invalid." },
          { name: "clearable / clearLabel", type: "boolean / string", default: 'false / "Clear selection"', description: "Show a clear button and customize its label." },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Trigger height." },
          { name: "name", type: "string", description: "Renders a hidden input with the selected value for forms." },
          { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "Popover alignment relative to the trigger." },
          { name: "id / aria-label / aria-describedby / aria-invalid", type: "native props", description: "Forwarded to the trigger button." },
        ],
      },
      {
        part: "ComboboxOption",
        props: [
          { name: "value", type: "string", required: true, description: "Stable value returned by onValueChange." },
          { name: "label", type: "string", required: true, description: "Visible label and default search text." },
          { name: "description", type: "string", description: "Secondary line; also included in search matching." },
          { name: "icon", type: "ReactNode", description: "Optional leading icon in the option list." },
          { name: "disabled", type: "boolean", default: "false", description: "Prevent selecting this option." },
          { name: "keywords", type: "string[]", description: "Extra search terms that match this option." },
        ],
      },
    ],
    accessibility: [
      "The trigger is a button with `aria-expanded` and a dialog popup. Opening the popup focuses the search input, which uses the combobox pattern with `aria-activedescendant` for the highlighted option.",
      "ArrowUp and ArrowDown move the highlight, Enter selects, and Escape closes and returns focus to the trigger. Opening again clears the previous search.",
      "Each option exposes `role=\"option\"` with `aria-selected`; disabled options use `aria-disabled` and cannot be selected.",
      "The search input is labeled from `searchPlaceholder`, and the popup dialog from `dialogLabel`; both can be customized for localization.",
    ],
  }),

  doc("pagination", {
    preview: PaginationDemo,
    previewMinHeight: 220,
    usage:
      "Pagination renders page controls and leaves state management to you, so it works in Server Components or with URL search params. Pass the current `page` and `totalPages`; `onPageChange` receives the requested page. `getPaginationItems` is exported for building custom pagers with the same range logic.",
    variants: [
      { name: "Edges", description: "Show first and last pages by default; set showEdges={false} for a window-only layout." },
      { name: "Sibling count", description: "Control how many page buttons appear beside the current page." },
      { name: "Prev / next only", description: "Set showPrevNext={false} to hide the arrow buttons." },
      { name: "Disabled / custom labels", description: "Disable every control or localize arrow labels." },
    ],
    code: `
"use client";

import { useState } from "react";
import { Pagination } from "ylui";

export function PaginationExample() {
  const [page, setPage] = useState(4);

  return (
    <div className="flex flex-col items-center gap-4">
      <Pagination page={page} totalPages={12} onPageChange={setPage} />
      <p className="text-xs text-muted-foreground">
        Showing page {page} of 12 · 240 results
      </p>
    </div>
  );
}
`,
    props: [
      {
        part: "Pagination",
        props: [
          { name: "page", type: "number", required: true, description: "Current 1-based page. Out-of-range values are clamped for display." },
          { name: "totalPages", type: "number", required: true, description: "Total number of pages. Renders nothing when below 2." },
          { name: "onPageChange", type: "(page: number) => void", description: "Called with the requested page when a different page is activated." },
          { name: "siblingCount", type: "number", default: "1", description: "Number of page buttons shown on each side of the current page." },
          { name: "showEdges", type: "boolean", default: "true", description: "Always include the first and last pages." },
          { name: "showPrevNext", type: "boolean", default: "true", description: "Show previous and next arrow buttons." },
          { name: "disabled", type: "boolean", default: "false", description: "Disable all controls." },
          { name: "previousLabel / nextLabel", type: "string", default: '"Go to previous page" / "Go to next page"', description: "Accessible labels for the arrow buttons." },
          { name: "aria-label / className / ref", type: "nav props", default: '"Pagination"', description: "Accessible name and styling for the wrapping nav element." },
        ],
      },
      {
        part: "getPaginationItems(page, totalPages, siblingCount?, showEdges?)",
        props: [
          { name: "returns", type: 'Array<number | "ellipsis-start" | "ellipsis-end">', description: "Page numbers and logical ellipsis markers. A single missing page in a gap is rendered as that page instead of an ellipsis." },
        ],
      },
    ],
    accessibility: [
      "The wrapping `<nav>` has the accessible label “Pagination” by default and can be renamed through `aria-label`.",
      "The current page button uses `aria-current=\"page\"`; every page button has a descriptive label (“Page 5”).",
      "Previous and next buttons disable automatically at the first and last page, and are labeled for screen readers.",
      "Buttons use native keyboard activation and a visible focus ring; ellipses are hidden from assistive technology.",
    ],
  }),

  doc("context-menu", {
    preview: ContextMenuDemo,
    previewMinHeight: 420,
    usage:
      "ContextMenu opens at the pointer on right-click, long-press or the context-menu key. Its items mirror DropdownMenu: plain actions, checkbox and radio items, groups, labels, shortcuts and submenus. Checkbox and radio items keep the menu open by default (`closeOnSelect` opts into closing).",
    variants: [
      { name: "Item", description: "Action row with optional icon, shortcut, inset and destructive variant." },
      { name: "CheckboxItem / RadioGroup", description: "Toggling options with controlled or uncontrolled state." },
      { name: "Submenu", description: "Nested actions opened with hover or ArrowRight." },
      { name: "Label / Separator / Shortcut", description: "Structure and keyboard hints for longer menus." },
    ],
    code: `
"use client";

import { useState } from "react";
import {
  ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem,
  ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem,
  ContextMenuSeparator, ContextMenuTrigger,
} from "ylui";

export function ContextMenuExample() {
  const [showHidden, setShowHidden] = useState(false);
  const [view, setView] = useState("grid");

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div
          tabIndex={0}
          className="flex h-36 w-80 items-center justify-center rounded-lg border border-dashed border-border-strong bg-surface text-sm text-muted-foreground"
        >
          Right-click anywhere here
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuLabel>Document</ContextMenuLabel>
        <ContextMenuItem>Open</ContextMenuItem>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem
          checked={showHidden}
          onCheckedChange={(checked) => setShowHidden(checked === true)}
        >
          Show hidden files
        </ContextMenuCheckboxItem>
        <ContextMenuLabel>View</ContextMenuLabel>
        <ContextMenuRadioGroup value={view} onValueChange={setView}>
          <ContextMenuRadioItem value="grid">Grid</ContextMenuRadioItem>
          <ContextMenuRadioItem value="list">List</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
`,
    props: [
      {
        part: "ContextMenu (Root) / ContextMenuTrigger",
        props: [
          { name: "asChild (Trigger)", type: "boolean", default: "false", description: "Attach context-menu behavior to your own element. Give non-button triggers tabIndex={0} so keyboard users can reach them." },
          { name: "modal", type: "boolean", default: "true", description: "Lock page scroll and block outside interaction while open." },
        ],
      },
      {
        part: "ContextMenuContent",
        props: [
          { name: "container", type: "HTMLElement | null", description: "Portal target. Defaults to PortalContainerProvider, then document.body." },
          { name: "collisionPadding", type: "number", default: "8", description: "Padding kept from viewport edges while shifting." },
          { name: "className", type: "string", description: "Panel width defaults to 192px; merge utilities to resize or style." },
        ],
      },
      {
        part: "ContextMenuItem / ContextMenuCheckboxItem / ContextMenuRadioItem",
        props: [
          { name: "inset", type: "boolean", default: "false", description: "Align a regular item with indicator rows." },
          { name: "variant (Item)", type: '"default" | "destructive"', default: '"default"', description: "Use destructive styling for dangerous actions." },
          { name: "checked / defaultChecked / onCheckedChange", type: "checkbox state", default: "false", description: "Controlled or uncontrolled checkbox state." },
          { name: "value (RadioItem)", type: "string", required: true, description: "Value selected inside ContextMenuRadioGroup." },
          { name: "closeOnSelect", type: "boolean", default: "false", description: "Close the menu after toggling or selecting." },
        ],
      },
      {
        part: "ContextMenuRadioGroup / Sub components / Label / Separator / Shortcut",
        props: [
          { name: "value / defaultValue / onValueChange (RadioGroup)", type: "string / handler", description: "Controlled or uncontrolled selected value." },
          { name: "ContextMenuSub / SubTrigger / SubContent", type: "components", description: "Nested submenu matching DropdownMenu behavior; SubContent accepts container." },
          { name: "inset (Label / SubTrigger)", type: "boolean", default: "false", description: "Indent to align with indicator rows." },
        ],
      },
    ],
    accessibility: [
      "Right-click, long-press and the keyboard context-menu key (Shift+F10 or the menu key) all open the menu at the focused element.",
      "The menu uses `role=\"menu\"` with menuitem, menuitemcheckbox and menuitemradio roles; `aria-checked` reflects checkbox and radio state.",
      "Arrow keys move between enabled items, ArrowRight opens a submenu, ArrowLeft closes it, Enter or Space activates an item and Escape closes the whole menu and restores focus.",
      "Give any non-button trigger `tabIndex={0}` so keyboard-only users can focus it before opening the menu.",
    ],
  }),

  doc("navigation-menu", {
    preview: NavigationMenuDemo,
    previewMinHeight: 460,
    previewAlign: "start",
    usage:
      "NavigationMenu builds a site header with flyout panels that share one animated viewport. Use `NavigationMenuTrigger` for panels and `NavigationMenuLink` for direct links. It is ideal for product navigation with rich menus; for action lists triggered by a button, use DropdownMenu.",
    variants: [
      { name: "Direct links", description: "Simple NavigationMenuLink items without a panel." },
      { name: "Flyout panels", description: "Trigger and Content pairs render inside a shared animated viewport." },
      { name: "Rich content", description: "Panels can hold any layout: link grids, descriptions, icons or featured cards." },
      { name: "Router integration", description: "Use NavigationMenuLink asChild to render Next.js Link or other router links." },
    ],
    code: `
import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink,
  NavigationMenuList, NavigationMenuTrigger,
} from "ylui";

export function NavigationMenuExample() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-64 gap-1 p-2">
              <li>
                <NavigationMenuLink href="/docs/components">Components</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="/docs/theming">Theming</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="/docs/customization">Customization</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/installation">Installation</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs/changelog">Changelog</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
`,
    props: [
      {
        part: "NavigationMenu (Root)",
        props: [
          { name: "children", type: "ReactNode", required: true, description: "A NavigationMenuList; the animated viewport is rendered automatically." },
          { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Navigation direction and arrow-key axis." },
          { name: "delayDuration", type: "number", default: "200", description: "Delay before a hovered menu opens." },
          { name: "skipDelayDuration", type: "number", default: "300", description: "Instant-open window when moving between triggers." },
          { name: "className / aria-label / ref", type: "nav props", description: "Styles and accessible name for the root navigation landmark." },
        ],
      },
      {
        part: "NavigationMenuList / Item / Trigger",
        props: [
          { name: "NavigationMenuTrigger", type: "button component", description: "Opens and closes its sibling NavigationMenuContent, with a rotating chevron." },
          { name: "className", type: "string", description: "Customize the pill bar list, item spacing or trigger appearance." },
        ],
      },
      {
        part: "NavigationMenuContent / NavigationMenuLink",
        props: [
          { name: "className (Content)", type: "string", description: "Panel content container; sized automatically from its children." },
          { name: "asChild (Link)", type: "boolean", default: "false", description: "Render a router link or custom anchor with navigation link styling." },
          { name: "href / onClick / target / rel", type: "anchor props", description: "Native link attributes; the component renders an anchor by default." },
        ],
      },
    ],
    accessibility: [
      "Renders a `<nav>` landmark with a list of items; triggers are buttons with `aria-expanded` and `aria-controls`, and the active panel is announced.",
      "Enter, Space or ArrowDown opens a panel. ArrowLeft and ArrowRight move between top-level items, ArrowDown enters an open panel and Escape closes it and returns focus to the trigger.",
      "Hovering another trigger moves the shared viewport with smooth width and height transitions that are disabled under reduced motion.",
      "Use `aria-label` on the root to distinguish multiple navigation landmarks, and `asChild` to keep Next.js Link client-side navigation.",
    ],
  }),

  doc("slider", {
    preview: SliderDemo,
    previewMinHeight: 360,
    usage:
      "Slider selects a numeric value or a range. Pass a one-item array for a single thumb or a two-item array for a range. Use controlled `value` with `onValueChange` for formatted readouts, or `defaultValue` for simple cases. Always provide an accessible name via `aria-label` or `thumbLabels`.",
    variants: [
      { name: "Single value", description: "One thumb, e.g. volume or opacity." },
      { name: "Range", description: "Two or more thumbs by passing multiple values and thumbLabels." },
      { name: "Sizes", description: "sm and md tracks and thumbs." },
      { name: "Vertical / disabled", description: "Set orientation=\"vertical\" for equalizer-style controls; disabled blocks pointer and keyboard changes." },
    ],
    code: `
"use client";

import { useState } from "react";
import { Slider } from "ylui";

export function SliderExample() {
  const [volume, setVolume] = useState(64);
  const [price, setPrice] = useState([20, 60]);

  return (
    <div className="grid w-80 gap-7">
      <div className="grid gap-2.5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Volume</span>
          <span className="text-muted-foreground">{volume}%</span>
        </div>
        <Slider
          aria-label="Volume"
          value={[volume]}
          onValueChange={([value]) => setVolume(value ?? 0)}
        />
      </div>

      <div className="grid gap-2.5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Price range</span>
          <span className="text-muted-foreground">\${price[0]} – \${price[1]}</span>
        </div>
        <Slider
          aria-label="Price range"
          thumbLabels={["Minimum price", "Maximum price"]}
          value={price}
          min={0}
          max={100}
          step={5}
          onValueChange={setPrice}
        />
      </div>
    </div>
  );
}
`,
    props: [
      {
        part: "Slider",
        props: [
          { name: "value / defaultValue", type: "number[]", description: "Controlled or initial thumb values. Array length determines the number of thumbs." },
          { name: "onValueChange", type: "(value: number[]) => void", description: "Called while the value changes via pointer or keyboard." },
          { name: "onValueCommit", type: "(value: number[]) => void", description: "Called when an interaction ends." },
          { name: "min / max / step", type: "number", default: "0 / 100 / 1", description: "Range boundaries and increment." },
          { name: "size", type: '"sm" | "md"', default: '"md"', description: "Thickness of the track and thumb size." },
          { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Direction of the slider." },
          { name: "disabled", type: "boolean", default: "false", description: "Disable pointer and keyboard interaction." },
          { name: "thumbLabels", type: "string[]", description: "Accessible name for each thumb. Falls back to aria-label; range thumbs get minimum/maximum suffixes." },
          { name: "aria-label", type: "string", description: "Accessible name for a single thumb, or the base for range thumb labels." },
          { name: "className / ref", type: "native props", description: "Style the root element and access it." },
        ],
      },
    ],
    accessibility: [
      "Each thumb is a focusable `role=\"slider\"` with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`; `thumbLabels` names range thumbs individually.",
      "Arrow keys change the value by one step, PageUp/PageDown move by ten steps, and Home/End jump to the minimum or maximum.",
      "Disabled sliders expose `data-disabled` on the root and thumbs, and the thumbs are removed from the tab order.",
      "For ranges, explain the meaning of each thumb in its label, such as “Minimum price” and “Maximum price”.",
    ],
  }),

  doc("progress", {
    preview: ProgressDemo,
    previewMinHeight: 440,
    usage:
      "Progress communicates completion of a task. Pass a value from 0 to 100 for determinate progress, or omit `value` (or pass `null`) for an indeterminate bar. Use determinate progress when the total is known and an indeterminate animation while waiting for an estimate.",
    variants: [
      { name: "Determinate", description: "Accent fill scales with the percentage and animates smoothly." },
      { name: "Indeterminate", description: "Sliding segment used when completion cannot be measured." },
      { name: "sm / md", description: "4px or 6px track height." },
    ],
    code: `
import { Progress } from "ylui";

export function ProgressExample() {
  return (
    <div className="grid w-80 gap-5">
      <div className="grid gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Project setup</span>
          <span className="text-muted-foreground">72%</span>
        </div>
        <Progress value={72} aria-label="Project setup progress" />
      </div>

      <div className="grid gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Storage</span>
          <span className="text-muted-foreground">2.4 of 10 GB</span>
        </div>
        <Progress value={24} size="sm" aria-label="Storage usage" />
      </div>

      <div className="grid gap-2">
        <span className="text-sm font-medium">Syncing workspace</span>
        <Progress aria-label="Syncing workspace" />
      </div>
    </div>
  );
}
`,
    props: [
      {
        part: "Progress",
        props: [
          { name: "value", type: "number | null", description: "Completion from 0 to 100 (values outside the range are clamped). Omit or pass null for indeterminate." },
          { name: "size", type: '"sm" | "md"', default: '"md"', description: "Track thickness: 4px or 6px." },
          { name: "aria-label / aria-labelledby", type: "string", description: "Accessible name describing the task being measured." },
          { name: "className / ref", type: "native props", description: "Style the root track and access the element." },
        ],
      },
    ],
    accessibility: [
      "Renders `role=\"progressbar\"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax` for determinate progress.",
      "Indeterminate progress omits `aria-valuenow` and exposes `data-state=\"indeterminate\"` so assistive technology announces an unknown value.",
      "Give the bar an accessible name with `aria-label` or `aria-labelledby`, and pair it with visible text showing the same value.",
      "Indeterminate motion is disabled by the global reduced-motion rules.",
    ],
  }),

  doc("scroll-area", {
    preview: ScrollAreaDemo,
    previewMinHeight: 380,
    usage:
      "ScrollArea wraps native scrolling with consistent, theme-aware scrollbars across browsers. Give the root a height or max-height and a width. Choose `vertical`, `horizontal` or `both` scrollbars, and use the `type` prop to control when scrollbars appear.",
    variants: [
      { name: 'type="hover"', description: "Scrollbars appear while hovering or scrolling; the default." },
      { name: 'type="auto"', description: "Scrollbars appear only when content overflows." },
      { name: 'type="scroll"', description: "Scrollbars stay visible while content is scrollable." },
      { name: 'type="always"', description: "Scrollbars are always rendered." },
      { name: "Orientation", description: "vertical, horizontal or both." },
    ],
    code: `
import { Badge, ScrollArea, Separator } from "ylui";

const releases = [
  { version: "v0.1.0", title: "Initial public release", notes: "32 components, theme provider and full documentation." },
  { version: "v0.0.9", title: "Data table improvements", notes: "Pagination, row selection and sticky headers." },
  { version: "v0.0.8", title: "Command palette", notes: "Keyboard-first Command component with filtering." },
  { version: "v0.0.7", title: "Date controls", notes: "Calendar, DatePicker and Combobox." },
  { version: "v0.0.6", title: "Theme tokens", notes: "Semantic CSS variables with light-dark() support." },
];

export function ScrollAreaExample() {
  return (
    <div className="grid w-80 gap-2.5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Release history</span>
        <Badge variant="secondary" size="sm">{releases.length} releases</Badge>
      </div>
      <ScrollArea
        type="always"
        className="h-48 rounded-lg border border-border bg-surface"
      >
        <div className="p-4">
          {releases.map((release, index) => (
            <div key={release.version}>
              {index > 0 ? <Separator className="my-3" /> : null}
              <p className="font-mono text-xs text-primary">{release.version}</p>
              <p className="mt-1 text-sm font-medium">{release.title}</p>
              <p className="text-xs text-muted-foreground">{release.notes}</p>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
`,
    props: [
      {
        part: "ScrollArea",
        props: [
          { name: "orientation", type: '"vertical" | "horizontal" | "both"', default: '"vertical"', description: "Which custom scrollbars to render." },
          { name: "type", type: '"hover" | "scroll" | "auto" | "always"', default: '"hover"', description: "When scrollbars are shown." },
          { name: "scrollHideDelay", type: "number", default: "600", description: "Delay in milliseconds before hover/scroll scrollbars hide." },
          { name: "dir", type: '"ltr" | "rtl"', description: "Reading direction for horizontal scrolling." },
          { name: "className / ref / ...props", type: "HTMLAttributes<HTMLDivElement>", description: "Set height, width, borders and radius on the root; remaining props go to the root." },
        ],
      },
    ],
    accessibility: [
      "Uses native overflow scrolling, so keyboard arrows, PageUp/PageDown, Home/End and touch gestures continue to work.",
      "The viewport receives a visible focus ring for keyboard users; add `role=\"region\"` and an `aria-label` when the scrollable area is a distinct section.",
      "Scrollbar thumbs have a larger invisible hit area for pointer users while remaining visually thin.",
      "Avoid placing focusable content fully outside the visible area without a way to scroll it into view.",
    ],
  }),
];
