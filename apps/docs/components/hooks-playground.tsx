"use client";

import { Check, Copy, Minus, Moon, Plus, Sun } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  useControllableState,
  useCopyToClipboard,
  useMediaQuery,
  useTheme,
  useToast,
} from "ylui";

import { useDocsLocale } from "@/lib/i18n/use-docs-locale";

export function HooksPlayground() {
  const zh = useDocsLocale() === "zh";
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { toast } = useToast();
  const { copied, copy } = useCopyToClipboard({ timeout: 1800 });
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const isWide = useMediaQuery("(min-width: 1024px)");
  const [count, setCount] = useControllableState<number>({ defaultProp: 0 });

  const hookTitle = (name: string) => (
    <code className="font-mono text-[13px]">{name}</code>
  );

  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Card className="bg-surface">
        <CardHeader>
          <CardTitle>{hookTitle("useTheme")}</CardTitle>
          <CardDescription>
            {zh
              ? "在任意客户端组件中读取并更新当前主题。"
              : "Read and update the theme from any Client Component."}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="flex flex-wrap items-center gap-2 text-[12px]">
            <Badge variant="secondary">
              {zh ? "偏好" : "theme"}: {theme}
            </Badge>
            <Badge variant="primary">
              {zh ? "实际" : "resolved"}: {resolvedTheme}
            </Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={theme === "light" ? "primary" : "outline"}
              onClick={() => setTheme("light")}
            >
              <Sun className="size-3.5" aria-hidden="true" />
              {zh ? "浅色" : "Light"}
            </Button>
            <Button
              size="sm"
              variant={theme === "dark" ? "primary" : "outline"}
              onClick={() => setTheme("dark")}
            >
              <Moon className="size-3.5" aria-hidden="true" />
              {zh ? "深色" : "Dark"}
            </Button>
            <Button
              size="sm"
              variant={theme === "system" ? "primary" : "outline"}
              onClick={() => setTheme("system")}
            >
              {zh ? "跟随系统" : "System"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-surface">
        <CardHeader>
          <CardTitle>{hookTitle("useToast")}</CardTitle>
          <CardDescription>
            {zh
              ? "从最近的 ToastProvider 中推入无障碍通知。"
              : "Enqueue accessible notifications from the nearest ToastProvider."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={() =>
              toast({
                title: zh ? "Hooks 已内置" : "Hooks are included",
                description: zh
                  ? "useTheme、useToast、useMediaQuery 等 Hook 随 ylui 一同提供。"
                  : "useTheme, useToast, useMediaQuery and more ship with ylui.",
                variant: "success",
              })
            }
          >
            {zh ? "显示成功通知" : "Show success toast"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast({
                title: zh ? "温馨提示" : "Heads up",
                description: zh
                  ? "通知在悬停或获得焦点时会暂停自动关闭。"
                  : "Toasts pause while hovered or focused.",
                variant: "info",
              })
            }
          >
            {zh ? "显示信息通知" : "Show info toast"}
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-surface">
        <CardHeader>
          <CardTitle>{hookTitle("useMediaQuery")}</CardTitle>
          <CardDescription>
            {zh
              ? "对 SSR 安全的媒体查询订阅，并实时响应变化。"
              : "SSR-safe media query subscriptions that update live."}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2.5 text-[13px]">
          <div className="flex items-center justify-between gap-3 rounded-[8px] border border-border bg-background px-3 py-2.5">
            <code className="font-mono text-[12px] text-muted-foreground">
              (prefers-color-scheme: dark)
            </code>
            <Badge variant={prefersDark ? "primary" : "secondary"} size="sm">
              {String(prefersDark)}
            </Badge>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-[8px] border border-border bg-background px-3 py-2.5">
            <code className="font-mono text-[12px] text-muted-foreground">(min-width: 1024px)</code>
            <Badge variant={isWide ? "primary" : "secondary"} size="sm">
              {String(isWide)}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-surface">
        <CardHeader>
          <CardTitle>{hookTitle("useCopyToClipboard")}</CardTitle>
          <CardDescription>
            {zh
              ? "写入剪贴板，并提供短暂的已复制标记与错误状态。"
              : "Clipboard writes with a temporary copied flag and error state."}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="flex items-center justify-between gap-3 rounded-[8px] border border-border bg-background px-3 py-2">
            <code className="min-w-0 truncate font-mono text-[12px] text-foreground">
              npm install ylui
            </code>
            <Button
              size="sm"
              variant="outline"
              onClick={() => void copy("npm install ylui")}
              aria-label={copied ? (zh ? "已复制" : "Copied") : zh ? "复制安装命令" : "Copy install command"}
            >
              {copied ? (
                <Check className="size-3.5 text-[var(--yl-success)]" aria-hidden="true" />
              ) : (
                <Copy className="size-3.5" aria-hidden="true" />
              )}
              {copied ? (zh ? "已复制" : "Copied") : zh ? "复制" : "Copy"}
            </Button>
          </div>
          <p className="text-[12px] text-muted-foreground">
            {copied
              ? zh
                ? "已复制！标记将在 1.8 秒后重置。"
                : "Copied! The flag resets after 1.8 seconds."
              : zh
                ? "点击复制即可写入剪贴板。"
                : "Click copy to write to your clipboard."}
          </p>
        </CardContent>
      </Card>

      <Card className="bg-surface md:col-span-2">
        <CardHeader>
          <CardTitle>{hookTitle("useControllableState")}</CardTitle>
          <CardDescription>
            {zh
              ? "一个 Hook 即可让组件同时支持受控与非受控模式。此计数器为非受控模式，并使用函数式更新。"
              : "One hook for components that work both controlled and uncontrolled. This counter is uncontrolled and uses functional updates."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-4">
          <output className="min-w-16 text-[32px] leading-none font-semibold tracking-[-0.04em] text-foreground tabular-nums">
            {count}
          </output>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setCount((previous) => previous + 1)}>
              <Plus className="size-3.5" aria-hidden="true" />
              {zh ? "加一" : "Increment"}
            </Button>
            <Button size="sm" variant="outline" onClick={() => setCount((previous) => previous + 5)}>
              +5
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setCount(0)}>
              <Minus className="size-3.5" aria-hidden="true" />
              {zh ? "重置" : "Reset"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
