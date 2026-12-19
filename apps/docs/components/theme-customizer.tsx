"use client";

import { useState, type CSSProperties } from "react";
import { Moon, Sun } from "lucide-react";
import {
  accentNames,
  accentPresets,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  createThemeCSS,
  Input,
  Label,
  Progress,
  Slider,
  Switch,
  type AccentName,
} from "ylui";

import { useDocsLocale } from "@/lib/i18n/use-docs-locale";
import { CodeBlock } from "./code-block";

type PreviewMode = "light" | "dark";

export function ThemeCustomizer() {
  const zh = useDocsLocale() === "zh";
  const [accent, setAccent] = useState<AccentName>("violet");
  const [radius, setRadius] = useState(4);
  const [mode, setMode] = useState<PreviewMode>("light");

  const preset = accentPresets[accent];
  const generatedCss = createThemeCSS({ accent, radius });

  const previewStyle = {
    "--yl-primary": preset[mode].primary,
    "--yl-primary-foreground": preset[mode].primaryForeground,
    "--yl-radius-unit": `${radius}px`,
  } as CSSProperties;

  return (
    <div className="overflow-hidden rounded-[12px] border border-border bg-surface shadow-[var(--yl-shadow-xs)]">
      <div className="grid gap-5 border-b border-border p-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-5">
          <div>
            <p className="text-[12px] font-medium text-foreground">
              {zh ? "强调色" : "Accent color"}
            </p>
            <div
              className="mt-2.5 flex flex-wrap gap-2"
              role="group"
              aria-label={zh ? "强调色" : "Accent color"}
            >
              {accentNames.map((name) => {
                const option = accentPresets[name];
                const active = accent === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setAccent(name)}
                    aria-pressed={active}
                    className={`inline-flex h-8 items-center gap-2 rounded-full border pr-3 pl-1.5 text-[12px] font-medium outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)] ${
                      active
                        ? "border-foreground/40 bg-background text-foreground shadow-[var(--yl-shadow-xs)]"
                        : "border-border bg-background/60 text-muted-foreground hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    <span
                      className="inline-block size-5 rounded-full ring-1 ring-black/10"
                      style={{
                        background: `linear-gradient(90deg, ${option.light.primary} 50%, ${option.dark.primary} 50%)`,
                      }}
                      aria-hidden="true"
                    />
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-foreground">
                  {zh ? "基础圆角" : "Base radius"}
                </span>
                <span className="font-mono text-muted-foreground tabular-nums">{radius}px</span>
              </div>
              <div className="mt-3.5">
                <Slider
                  aria-label={zh ? "基础圆角" : "Base radius"}
                  value={[radius]}
                  min={2}
                  max={8}
                  step={0.5}
                  onValueChange={([value]) => setRadius(value ?? 4)}
                />
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">
                {zh
                  ? "同步缩放控件、卡片与对话框。"
                  : "Scales controls, cards and dialogs together."}
              </p>
            </div>

            <div>
              <p className="text-[12px] font-medium text-foreground">
                {zh ? "预览模式" : "Preview mode"}
              </p>
              <div
                className="mt-2.5 inline-flex rounded-[6px] border border-border bg-muted p-0.5"
                role="group"
                aria-label={zh ? "预览模式" : "Preview mode"}
              >
                {(
                  [
                    { value: "light", label: zh ? "浅色" : "Light", icon: Sun },
                    { value: "dark", label: zh ? "深色" : "Dark", icon: Moon },
                  ] as const
                ).map((option) => {
                  const Icon = option.icon;
                  const active = mode === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setMode(option.value)}
                      aria-pressed={active}
                      className={`inline-flex h-7 items-center gap-1.5 rounded-[4px] px-2.5 text-[12px] font-medium outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--yl-ring)] ${
                        active
                          ? "bg-background text-foreground shadow-[var(--yl-shadow-xs)]"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      {option.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">
                {zh ? "同一组 CSS 变量，适配两种模式。" : "Same CSS variables, both color modes."}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[10px] border border-border bg-background p-4">
          <p className="text-[12px] font-medium text-foreground">
            {zh ? "生成的覆盖变量" : "Generated overrides"}
          </p>
          <div className="mt-3 grid gap-2 font-mono text-[11.5px] leading-5 text-muted-foreground">
            <p className="truncate">
              <span className="text-foreground">--yl-primary</span>: light-dark(
              {preset.light.primary}, {preset.dark.primary})
            </p>
            <p className="truncate">
              <span className="text-foreground">--yl-primary-foreground</span>:{" "}
              {preset.light.primaryForeground} / {preset.dark.primaryForeground}
            </p>
            <p>
              <span className="text-foreground">--yl-radius-unit</span>: {radius}px
            </p>
          </div>
          <p className="mt-3 text-[11.5px] leading-5 text-muted-foreground">
            {zh ? (
              <>
                色调、悬停状态与焦点环会通过 <code className="font-mono">color-mix()</code>{" "}
                自动推导，无需维护额外变量。
              </>
            ) : (
              <>
                Tints, hover states and focus rings re-derive automatically with{" "}
                <code className="font-mono">color-mix()</code> — no extra variables to maintain.
              </>
            )}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2">
        <div
          data-theme={mode}
          style={previewStyle}
          className="docs-preview-stage min-h-[380px] border-b border-border lg:border-r lg:border-b-0"
        >
          <div className="docs-preview-content">
            <Card className="w-full max-w-sm">
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle className="text-[15px]">
                    {zh ? "新建工作区" : "New workspace"}
                  </CardTitle>
                  <span className="rounded-full border border-[var(--yl-primary-border)] bg-[var(--yl-primary-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--yl-primary)]">
                    {zh ? "预览" : "Preview"}
                  </span>
                </div>
                <CardDescription>
                  {zh
                    ? "组件会即时继承强调色、圆角与颜色模式。"
                    : "Components inherit the accent, radius and color mode instantly."}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid gap-1.5">
                  <Label htmlFor="customizer-workspace">
                    {zh ? "工作区名称" : "Workspace name"}
                  </Label>
                  <Input
                    id="customizer-workspace"
                    defaultValue={zh ? "Acme 设计团队" : "Acme Design"}
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[13px] font-medium text-foreground">
                      {zh ? "公开预览" : "Public preview"}
                    </p>
                    <p className="text-[12px] text-muted-foreground">
                      {zh ? "拥有链接的任何人均可查看。" : "Anyone with the link can view."}
                    </p>
                  </div>
                  <Switch aria-label={zh ? "公开预览" : "Public preview"} defaultChecked />
                </div>
                <div className="grid gap-1.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-muted-foreground">{zh ? "已用存储" : "Storage used"}</span>
                    <span className="font-medium text-foreground tabular-nums">64%</span>
                  </div>
                  <Progress value={64} size="sm" aria-label={zh ? "已用存储" : "Storage used"} />
                </div>
              </CardContent>
              <CardFooter className="justify-end">
                <Button variant="outline" size="sm">
                  {zh ? "取消" : "Cancel"}
                </Button>
                <Button size="sm">{zh ? "创建工作区" : "Create workspace"}</Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        <CodeBlock
          code={generatedCss}
          title="theme.css"
          className="min-w-0 rounded-none border-0 shadow-none"
        />
      </div>
    </div>
  );
}
