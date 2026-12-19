import { Copy, Download, Share2, Trash2 } from "lucide-react";
import { Button, Separator, Tooltip, TooltipContent, TooltipTrigger } from "ylui";

const actions = [
  { label: "Copy link", shortcut: "⌘C", icon: Copy },
  { label: "Download file", shortcut: "⌘S", icon: Download },
  { label: "Share with team", shortcut: "⌘⇧S", icon: Share2 },
] as const;

export function TooltipDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-1 rounded-[10px] border border-border bg-surface p-2 shadow-[var(--yl-shadow-xs)]">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Tooltip key={action.label}>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={action.label}>
                  <Icon className="size-4" aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {action.label}
                <span className="ml-2 font-mono text-[10px] opacity-70">{action.shortcut}</span>
              </TooltipContent>
            </Tooltip>
          );
        })}
        <Separator orientation="vertical" className="mx-1 h-5" />
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Delete permanently"
              className="text-[var(--yl-destructive)] hover:bg-[var(--yl-destructive-soft)]"
            >
              <Trash2 className="size-4" aria-hidden="true" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Delete permanently</TooltipContent>
        </Tooltip>
      </div>
      <p className="text-[12px] text-muted-foreground">
        Hover or focus an icon to reveal its tooltip.
      </p>
    </div>
  );
}
