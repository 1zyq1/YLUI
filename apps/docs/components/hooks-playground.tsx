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

export function HooksPlayground() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { toast } = useToast();
  const { copied, copy } = useCopyToClipboard({ timeout: 1800 });
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const isWide = useMediaQuery("(min-width: 1024px)");
  const [count, setCount] = useControllableState<number>({ defaultProp: 0 });

  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Card className="bg-surface">
        <CardHeader>
          <CardTitle>
            <code className="font-mono text-[13px]">useTheme</code>
          </CardTitle>
          <CardDescription>Read and update the theme from any Client Component.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="flex flex-wrap items-center gap-2 text-[12px]">
            <Badge variant="secondary">theme: {theme}</Badge>
            <Badge variant="primary">resolved: {resolvedTheme}</Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={theme === "light" ? "primary" : "outline"}
              onClick={() => setTheme("light")}
            >
              <Sun className="size-3.5" aria-hidden="true" />
              Light
            </Button>
            <Button
              size="sm"
              variant={theme === "dark" ? "primary" : "outline"}
              onClick={() => setTheme("dark")}
            >
              <Moon className="size-3.5" aria-hidden="true" />
              Dark
            </Button>
            <Button
              size="sm"
              variant={theme === "system" ? "primary" : "outline"}
              onClick={() => setTheme("system")}
            >
              System
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-surface">
        <CardHeader>
          <CardTitle>
            <code className="font-mono text-[13px]">useToast</code>
          </CardTitle>
          <CardDescription>Enqueue accessible notifications from the nearest ToastProvider.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={() =>
              toast({
                title: "Hooks are included",
                description: "useTheme, useToast, useMediaQuery and more ship with ylui.",
                variant: "success",
              })
            }
          >
            Show success toast
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              toast({
                title: "Heads up",
                description: "Toasts pause while hovered or focused.",
                variant: "info",
              })
            }
          >
            Show info toast
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-surface">
        <CardHeader>
          <CardTitle>
            <code className="font-mono text-[13px]">useMediaQuery</code>
          </CardTitle>
          <CardDescription>SSR-safe media query subscriptions that update live.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2.5 text-[13px]">
          <div className="flex items-center justify-between gap-3 rounded-[8px] border border-border bg-background px-3 py-2.5">
            <code className="font-mono text-[12px] text-muted-foreground">
              (prefers-color-scheme: dark)
            </code>
            <Badge variant={prefersDark ? "primary" : "secondary"} size="sm">
              {prefersDark ? "true" : "false"}
            </Badge>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-[8px] border border-border bg-background px-3 py-2.5">
            <code className="font-mono text-[12px] text-muted-foreground">(min-width: 1024px)</code>
            <Badge variant={isWide ? "primary" : "secondary"} size="sm">
              {isWide ? "true" : "false"}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-surface">
        <CardHeader>
          <CardTitle>
            <code className="font-mono text-[13px]">useCopyToClipboard</code>
          </CardTitle>
          <CardDescription>Clipboard writes with a temporary copied flag and error state.</CardDescription>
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
              aria-label={copied ? "Copied" : "Copy install command"}
            >
              {copied ? (
                <Check className="size-3.5 text-[var(--yl-success)]" aria-hidden="true" />
              ) : (
                <Copy className="size-3.5" aria-hidden="true" />
              )}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
          <p className="text-[12px] text-muted-foreground">
            {copied ? "Copied! The flag resets after 1.8 seconds." : "Click copy to write to your clipboard."}
          </p>
        </CardContent>
      </Card>

      <Card className="bg-surface md:col-span-2">
        <CardHeader>
          <CardTitle>
            <code className="font-mono text-[13px]">useControllableState</code>
          </CardTitle>
          <CardDescription>
            One hook for components that work both controlled and uncontrolled. This counter is
            uncontrolled and uses functional updates.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-4">
          <output className="min-w-16 text-[32px] leading-none font-semibold tracking-[-0.04em] text-foreground tabular-nums">
            {count}
          </output>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setCount((previous) => previous + 1)}>
              <Plus className="size-3.5" aria-hidden="true" />
              Increment
            </Button>
            <Button size="sm" variant="outline" onClick={() => setCount((previous) => previous + 5)}>
              +5
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setCount(0)}>
              <Minus className="size-3.5" aria-hidden="true" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
