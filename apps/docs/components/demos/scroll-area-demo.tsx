import { Badge, ScrollArea, Separator } from "ylui";

const releases = [
  {
    version: "v0.1.0",
    date: "January 2026",
    title: "Initial public release",
    notes: "32 components, theme provider, 40+ design tokens and full documentation.",
  },
  {
    version: "v0.0.9",
    date: "December 2025",
    title: "Data table improvements",
    notes: "Added pagination, row selection and sticky headers to DataTable.",
  },
  {
    version: "v0.0.8",
    date: "December 2025",
    title: "Command palette",
    notes: "Introduced the Command component with keyboard navigation and filtering.",
  },
  {
    version: "v0.0.7",
    date: "November 2025",
    title: "Date controls",
    notes: "New Calendar, DatePicker and Combobox components.",
  },
  {
    version: "v0.0.6",
    date: "November 2025",
    title: "Theme tokens",
    notes: "Semantic tokens moved to CSS variables with light-dark() support.",
  },
  {
    version: "v0.0.5",
    date: "October 2025",
    title: "Overlay primitives",
    notes: "Dialog, AlertDialog, Popover, DropdownMenu and Tooltip.",
  },
];

export function ScrollAreaDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2.5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[13px] font-medium text-foreground">Release history</span>
        <Badge variant="secondary" size="sm">
          {releases.length} releases
        </Badge>
      </div>

      <ScrollArea
        type="always"
        role="region"
        aria-label="Release history"
        className="h-[220px] rounded-[10px] border border-border bg-surface shadow-[var(--yl-shadow-xs)]"
      >
        <div className="p-4">
          {releases.map((release, index) => (
            <div key={release.version}>
              {index > 0 ? <Separator className="my-3.5" /> : null}
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-medium text-[var(--yl-primary)]">
                  {release.version}
                </span>
                <span className="text-[11px] text-muted-foreground">{release.date}</span>
              </div>
              <p className="mt-1.5 text-[13px] font-medium text-foreground">{release.title}</p>
              <p className="mt-0.5 text-[12px] leading-5 text-muted-foreground">{release.notes}</p>
            </div>
          ))}
        </div>
      </ScrollArea>

      <p className="text-[12px] text-muted-foreground">
        Native scrolling with thin, theme-aware scrollbars.
      </p>
    </div>
  );
}
