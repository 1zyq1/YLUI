import { Moon, Sun } from "lucide-react";
import { Badge, Button, Input, Progress, Switch } from "ylui";

function ThemeCard({ mode }: { mode: "light" | "dark" }) {
  const dark = mode === "dark";
  return (
    <div
      data-theme={mode}
      className="rounded-[10px] border border-border bg-background p-4 text-foreground shadow-[var(--yl-shadow-sm)]"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium">
          {dark ? (
            <Moon className="size-3.5 text-muted-foreground" aria-hidden="true" />
          ) : (
            <Sun className="size-3.5 text-muted-foreground" aria-hidden="true" />
          )}
          {dark ? "Dark" : "Light"}
        </span>
        <Badge variant={dark ? "primary" : "secondary"} size="sm">
          {dark ? "System ready" : "Default"}
        </Badge>
      </div>

      <div className="mt-4 grid gap-3">
        <div className="grid gap-1.5">
          <span className="text-[11px] font-medium text-muted-foreground">Workspace</span>
          <Input aria-label={`${mode} workspace name`} defaultValue="YLUI Studio" />
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[12px] text-muted-foreground">Deployment previews</span>
          <Switch aria-label={`${mode} deployment previews`} defaultChecked />
        </div>
        <div className="grid gap-1.5">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>Build progress</span>
            <span className="tabular-nums">86%</span>
          </div>
          <Progress value={86} size="sm" aria-label={`${mode} build progress`} />
        </div>
        <div className="flex items-center justify-between gap-2 pt-1">
          <Button size="sm" variant="outline">
            Cancel
          </Button>
          <Button size="sm">Publish</Button>
        </div>
      </div>
    </div>
  );
}

export function ThemeDuo() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <ThemeCard mode="light" />
      <ThemeCard mode="dark" />
    </div>
  );
}
