import type { Metadata } from "next";

import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";
import { ThemeCustomizer } from "@/components/theme-customizer";

export const metadata: Metadata = {
  title: "主题",
  description: "基于 CSS 变量的浅色、深色与跟随系统主题，首屏无闪烁，并支持全面自定义。",
  alternates: { languages: { en: "/docs/theming", "zh-CN": "/zh/docs/theming" } },
};

const setupCode = `
import type { ReactNode } from "react";
import { ThemeProvider, ThemeScript } from "ylui";
import "ylui/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <ThemeScript />
        <ThemeProvider defaultTheme="system" storageKey="my-app-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
`;

const useThemeCode = `
"use client";

import { Moon, Sun } from "lucide-react";
import { Button, useTheme } from "ylui";

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const Icon = resolvedTheme === "dark" ? Sun : Moon;

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={resolvedTheme === "dark" ? "切换到浅色主题" : "切换到深色主题"}
      onClick={toggleTheme}
    >
      <Icon className="size-4" aria-hidden="true" />
    </Button>
  );
}
`;

const customThemeCode = `
import { createThemeCSS } from "ylui";

// 在构建时生成 CSS，或渲染到 <style> 标签中。
const themeCss = createThemeCSS({
  accent: "blue",
  radius: 5,
  fontSans: '"Inter", system-ui, sans-serif',
  overrides: {
    background: { light: "#ffffff", dark: "#0b1020" },
    success: "#0d9488",
  },
});

// themeCss 会包含：
// :root {
//   --yl-primary: light-dark(#2563eb, #60a5fa);
//   --yl-primary-foreground: light-dark(#ffffff, #0b1220);
//   --yl-radius-unit: 5px;
//   --yl-font-sans: "Inter", system-ui, sans-serif;
//   --yl-background: light-dark(#ffffff, #0b1020);
//   --yl-success: #0d9488;
//   ...自动派生的色调、悬停状态与焦点环
// }
`;

const scopedCode = `
// 为任意子树单独设置主题，不受页面主题影响。
<section data-theme="dark" className="rounded-xl border border-border p-6">
  <Button>始终为深色</Button>
</section>

// 也可以让局部面板跟随操作系统主题。
<aside data-theme="system">
  <Badge>跟随 prefers-color-scheme</Badge>
</aside>
`;

const portalCode = `
"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger, PortalContainerProvider, Button } from "ylui";

export function ScopedDialog() {
  const [host, setHost] = useState<HTMLDivElement | null>(null);

  return (
    <div ref={setHost} data-theme="dark" className="rounded-xl bg-background p-8">
      {host ? (
        <PortalContainerProvider container={host}>
          <Dialog>
            <DialogTrigger asChild>
              <Button>打开深色对话框</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>继承深色主题</DialogTitle>
            </DialogContent>
          </Dialog>
        </PortalContainerProvider>
      ) : null}
    </div>
  );
}
`;

const createThemeOptions: [string, string, string][] = [
  ["accent", '"violet" | "blue" | "emerald" | "amber" | "rose" | "neutral"', "应用经过对比度校验的强调色与前景色组合，同时覆盖浅色和深色模式。"],
  ["radius", "number | { unit?, sm?, md?, lg?, xl?, full? }", "数字会设置 --yl-radius-unit，sm、md、lg、xl 随之缩放；传入对象可单独覆盖各项圆角。"],
  ["fontSans / fontMono", "string", "设置 --yl-font-sans 或 --yl-font-mono，请提供完整的字体回退栈。"],
  ["overrides", "Record<string, string | { light, dark }>", "附加变量覆盖，键名可使用令牌名或完整 --yl-* 名称；成对对象会生成 light-dark(light, dark)。"],
  ['selector', 'string（默认 ":root"）', "生成样式块的作用域，例如 [data-yl-theme=\"ocean\"]。"],
];

const tokens: [string, string, string][] = [
  ["Background", "#FFFFFF", "#111113"],
  ["Surface", "#FAFAFA", "#18181B"],
  ["Foreground", "#171717", "#FAFAFA"],
  ["Muted", "#F3F4F6", "#27272A"],
  ["Border", "#E5E7EB", "#303036"],
  ["Secondary", "#737373", "#A1A1AA"],
  ["Primary", "#635BFF", "#8B83FF"],
  ["圆角", "4px 基准 · 6px 默认 · 10px 卡片 · 12px 对话框", "两种模式使用同一套比例"],
];

export default function ZhThemingPage() {
  return (
    <DocArticle width="5xl">
      <DocHeader
        eyebrow="设计基础"
        title="主题"
        description="YLUI 的主题完全由 CSS 变量组成，只需一个 data-theme 属性即可控制。同一套令牌驱动浅色、深色、跟随系统、局部预览与自定义品牌主题，并在加载时避免错误主题闪烁。"
      />

      <div className="docs-prose mt-8">
        <h2>主题是如何工作的</h2>
        <p>
          在 <code>&lt;html&gt;</code>（或任意祖先元素）上设置 <code>data-theme</code> 为{" "}
          <code>&quot;light&quot;</code>、<code>&quot;dark&quot;</code> 或 <code>&quot;system&quot;</code>。所有语义化令牌——
          background、surface、foreground、muted、border、primary、destructive 以及状态色——都以 CSS 自定义属性的形式定义在该元素上，
          所有组件只消费这些变量。
        </p>
        <div className="not-prose my-5 grid gap-3 sm:grid-cols-3">
          {[
            { mode: "light", hint: "中性白色表面，搭配紫罗兰强调色。" },
            { mode: "dark", hint: "深邃的中性表面，强调色更明亮。" },
            { mode: "system", hint: "实时跟随 prefers-color-scheme。" },
          ].map((item) => (
            <div
              key={item.mode}
              data-theme={item.mode}
              className="rounded-[10px] border border-border bg-background p-4 text-foreground shadow-[var(--yl-shadow-xs)]"
            >
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono text-[12px] text-foreground">data-theme=&quot;{item.mode}&quot;</code>
                <span className="size-3 rounded-full bg-[var(--yl-primary)]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-[12px] leading-5 text-muted-foreground">{item.hint}</p>
            </div>
          ))}
        </div>

        <h2>快速配置</h2>
        <p>
          在 <code>&lt;body&gt;</code> 顶部渲染一次 <code>ThemeScript</code>，并用 <code>ThemeProvider</code> 包裹应用。
          两者的 <code>storageKey</code> 与 <code>defaultTheme</code> 必须一致，确保首屏前脚本与 Provider 使用同一份偏好。
        </p>
        <CodeBlock code={setupCode} title="app/layout.tsx" language="tsx" />
        <ul>
          <li>
            <strong>首屏无闪烁</strong> —— 内联脚本在 React 水合前读取 localStorage 并设置 <code>data-theme</code>。
          </li>
          <li>
            <strong>跟随系统</strong> —— 当偏好为 <code>system</code> 时，Provider 监听 <code>prefers-color-scheme</code> 并更新{" "}
            <code>resolvedTheme</code>。
          </li>
          <li>
            <strong>持久化与同步</strong> —— 偏好保存在 localStorage 中，可跨浏览器标签页同步；存储被禁用时会自动回退到内存存储。
          </li>
          <li>
            <strong>无过渡闪烁</strong> —— 切换主题时会临时关闭 CSS 过渡，切换完成后立即恢复。
          </li>
        </ul>

        <h2>切换主题</h2>
        <p>
          在客户端组件中使用 <code>useTheme()</code>。它返回 <code>theme</code>（保存的偏好：<code>light</code>、
          <code>dark</code> 或 <code>system</code>）、<code>resolvedTheme</code>（始终为 <code>light</code> 或{" "}
          <code>dark</code>）、<code>systemTheme</code>、<code>setTheme</code> 与 <code>toggleTheme</code>。
        </p>
        <CodeBlock code={useThemeCode} title="components/theme-toggle.tsx" language="tsx" />
        <Callout tone="info">
          <strong>为 SSR 而设计。</strong> 水合期间 <code>useTheme()</code> 返回服务端快照以保证标记一致，水合完成后再更新。
          如果你的界面依赖首帧主题相关文本，请使用挂载检查避免服务端与客户端不一致。
        </Callout>

        <h2>自定义你的主题</h2>
        <p>
          调整强调色、基础圆角、字体或任意令牌，所有组件都会立即响应。下方生成的 CSS 实时更新，预览区域使用的正是{" "}
          <code>createThemeCSS</code> 生成的同一组变量。
        </p>
        <div className="not-prose my-6">
          <ThemeCustomizer />
        </div>

        <h3>createThemeCSS()</h3>
        <p>
          <code>createThemeCSS()</code> 是一个纯函数，返回一段 CSS。你可以在构建时写入样式表，或直接渲染到{" "}
          <code>&lt;style&gt;</code> 标签中。支持以下选项：
        </p>
        <div className="not-prose my-5 overflow-x-auto rounded-[10px] border border-border">
          <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-border bg-surface">
                {["选项", "类型", "说明"].map((heading) => (
                  <th key={heading} scope="col" className="px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {createThemeOptions.map(([option, type, description]) => (
                <tr key={option} className="border-b border-border last:border-b-0">
                  <td className="px-4 py-3 align-top font-mono text-[12px] font-medium text-foreground">{option}</td>
                  <td className="px-4 py-3 align-top font-mono text-[12px] leading-5 text-muted-foreground">{type}</td>
                  <td className="px-4 py-3 align-top text-[13px] leading-5 text-muted-foreground">{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CodeBlock code={customThemeCode} title="theme.ts" language="ts" />

        <h3>覆盖单个令牌</h3>
        <p>
          每个令牌都是 CSS 自定义属性。在引入 YLUI 之后于自己的样式表中覆盖即可——YLUI 的主题选择器使用零优先级的{" "}
          <code>:where()</code>，应用层覆盖自然生效：
        </p>
        <CodeBlock
          title="app/globals.css"
          language="css"
          code={`
@import "ylui/styles.css";

:root {
  --yl-radius-unit: 5px;
  --yl-font-sans: "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}

[data-theme="dark"] {
  --yl-background: #0a0a0c;
  --yl-surface: #131316;
}
`}
        />

        <h2>局部主题</h2>
        <p>
          由于主题只是元素上的 CSS 变量，任意子树都可以使用不同的主题。YLUI 官方文档的组件预览正是利用这一点，在同一页面内并排展示浅色与深色效果。
        </p>
        <CodeBlock code={scopedCode} title="局部主题" language="tsx" />
        <p>
          通过传送门渲染的浮层（对话框、菜单、气泡、工具提示、通知）会离开该子树。请使用{" "}
          <code>PortalContainerProvider</code> 或 <code>container</code> 属性让传送门挂载到带主题的元素内部：
        </p>
        <CodeBlock code={portalCode} title="components/scoped-dialog.tsx" language="tsx" />

        <h2>与 next-themes 配合</h2>
        <p>
          YLUI 不强制依赖 <code>next-themes</code>，<code>ThemeProvider</code> 已经处理持久化、系统监听与 SSR。如果应用已经在使用{" "}
          <code>next-themes</code>，请配置 <code>attribute=&quot;data-theme&quot;</code>，并避免同时渲染 YLUI 的{" "}
          <code>ThemeProvider</code>——YLUI 的样式会自动响应这个属性。
        </p>

        <h2>核心设计令牌</h2>
        <p>
          八个核心语义色针对浅色和深色模式分别定义。柔和底色、悬停状态与焦点环会在运行时通过 <code>color-mix()</code>{" "}
          自动派生，因此修改变量即可同步更新所有相关状态。
        </p>
        <div className="not-prose my-5 grid gap-3 sm:grid-cols-2">
          {tokens.map(([label, light, dark]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 rounded-[8px] border border-border bg-surface px-4 py-3"
            >
              <span className="text-[13px] font-medium text-foreground">{label}</span>
              <span className="text-right font-mono text-[11px] leading-4 text-muted-foreground">
                {light}
                {light !== dark ? (
                  <>
                    <br />
                    {dark}
                  </>
                ) : null}
              </span>
            </div>
          ))}
        </div>
      </div>
    </DocArticle>
  );
}
