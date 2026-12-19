import { Separator } from "ylui";

export function SeparatorDemo() {
  return (
    <div className="w-full max-w-md rounded-[10px] border border-border bg-surface p-5 shadow-[var(--yl-shadow-xs)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-foreground">
            Workspace members
          </h3>
          <p className="mt-0.5 text-[12px] text-muted-foreground">Manage who can access this project.</p>
        </div>
        <span className="text-[13px] font-medium text-foreground">8 seats</span>
      </div>

      <Separator className="my-4" />

      <div className="flex flex-wrap items-center gap-3 text-[13px] text-muted-foreground">
        <span className="font-medium text-foreground">Documentation</span>
        <Separator orientation="vertical" className="h-3.5" />
        <span>Components</span>
        <Separator orientation="vertical" className="h-3.5" />
        <span>Separator</span>
      </div>

      <Separator decorative={false} className="my-4" />

      <p className="text-[12px] leading-5 text-muted-foreground">
        Use <code className="docs-inline-code">decorative=&#123;false&#125;</code> when the divider
        carries meaning for assistive technology.
      </p>
    </div>
  );
}
