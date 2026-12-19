import { Moon, Sun } from "lucide-react";
import { Badge, Button, Input, Progress, Switch } from "ylui";

type ThemeLocale = "en" | "zh";

function ThemeCard({ mode, locale = "en" }: { mode: "light" | "dark"; locale?: ThemeLocale }) {
  const dark = mode === "dark";
  const zh = locale === "zh";
  const title = dark ? (zh ? "深色" : "Dark") : zh ? "浅色" : "Light";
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
          {title}
        </span>
        <Badge variant={dark ? "primary" : "secondary"} size="sm">
          {dark ? (zh ? "支持跟随系统" : "System ready") : zh ? "默认" : "Default"}
        </Badge>
      </div>

      <div className="mt-4 grid gap-3">
        <div className="grid gap-1.5">
          <span className="text-[11px] font-medium text-muted-foreground">
            {zh ? "工作区" : "Workspace"}
          </span>
          <Input
            aria-label={zh ? `${title}主题工作区名称` : `${mode} workspace name`}
            defaultValue={zh ? "YLUI 工作室" : "YLUI Studio"}
          />
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[12px] text-muted-foreground">
            {zh ? "部署预览" : "Deployment previews"}
          </span>
          <Switch
            aria-label={zh ? `${title}主题部署预览` : `${mode} deployment previews`}
            defaultChecked
          />
        </div>
        <div className="grid gap-1.5">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>{zh ? "构建进度" : "Build progress"}</span>
            <span className="tabular-nums">86%</span>
          </div>
          <Progress value={86} size="sm" aria-label={zh ? `${title}主题构建进度` : `${mode} build progress`} />
        </div>
        <div className="flex items-center justify-between gap-2 pt-1">
          <Button size="sm" variant="outline">
            {zh ? "取消" : "Cancel"}
          </Button>
          <Button size="sm">{zh ? "发布" : "Publish"}</Button>
        </div>
      </div>
    </div>
  );
}

export function ThemeDuo({ locale = "en" }: { locale?: ThemeLocale }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <ThemeCard mode="light" locale={locale} />
      <ThemeCard mode="dark" locale={locale} />
    </div>
  );
}
