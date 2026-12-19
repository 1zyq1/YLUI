import type { Metadata } from "next";
import { Moon, Sun } from "lucide-react";
import { accentNames, accentPresets } from "ylui";

import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "颜色",
  description: "YLUI 浅色与深色主题的语义化颜色令牌、强调色预设与使用建议。",
  alternates: { languages: { en: "/docs/colors", "zh-CN": "/zh/docs/colors" } },
};

const swatches = [
  { name: "Background", token: "--yl-background", light: "#FFFFFF", dark: "#111113", usage: "页面与输入框背景。" },
  { name: "Surface", token: "--yl-surface", light: "#FAFAFA", dark: "#18181B", usage: "卡片、对话框与菜单表面。" },
  { name: "Foreground", token: "--yl-foreground", light: "#171717", dark: "#FAFAFA", usage: "主要文字与图标。" },
  { name: "Muted", token: "--yl-muted", light: "#F3F4F6", dark: "#27272A", usage: "次级表面、悬停填充与轨道。" },
  { name: "Border", token: "--yl-border", light: "#E5E7EB", dark: "#303036", usage: "分割线与控件边框。" },
  { name: "Secondary", token: "--yl-secondary", light: "#737373", dark: "#A1A1AA", usage: "辅助文字与说明。" },
  { name: "Primary", token: "--yl-primary", light: "#635BFF", dark: "#8B83FF", usage: "主操作、焦点环与链接。" },
  { name: "Primary foreground", token: "--yl-primary-foreground", light: "#FFFFFF", dark: "#0E0D1A", usage: "强调色背景上的文字与图标。" },
  { name: "Destructive", token: "--yl-destructive", light: "#DC2626", dark: "#F87171", usage: "错误与危险操作。" },
  { name: "Success", token: "--yl-success", light: "#16A34A", dark: "#4ADE80", usage: "健康与完成状态。" },
  { name: "Warning", token: "--yl-warning", light: "#D97706", dark: "#FBBF24", usage: "需要关注与进行中状态。" },
  { name: "Info", token: "--yl-info", light: "#2563EB", dark: "#60A5FA", usage: "中性信息提示。" },
];

export default function ZhColorsPage() {
  return (
    <DocArticle width="5xl">
      <DocHeader
        eyebrow="设计基础"
        title="颜色"
        description="YLUI 使用少量语义化颜色令牌，而不是直接暴露原始色板。所有组件都引用令牌，因此浅色、深色、跟随系统与自定义主题始终保持一致。"
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {(
          [
            { mode: "light", label: "浅色主题", icon: Sun },
            { mode: "dark", label: "深色主题", icon: Moon },
          ] as const
        ).map((panel) => {
          const Icon = panel.icon;
          return (
            <div
              key={panel.mode}
              data-theme={panel.mode}
              className="rounded-[12px] border border-border bg-background p-5 text-foreground shadow-[var(--yl-shadow-xs)]"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="inline-flex items-center gap-2 text-[14px] font-semibold tracking-[-0.01em]">
                  <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
                  {panel.label}
                </h2>
                <code className="font-mono text-[11px] text-muted-foreground">data-theme=&quot;{panel.mode}&quot;</code>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
                {swatches.map((swatch) => (
                  <div key={swatch.token}>
                    <div
                      className="h-12 rounded-[6px] border border-border"
                      style={{ backgroundColor: `var(${swatch.token})` }}
                      aria-hidden="true"
                    />
                    <p className="mt-1.5 text-[11.5px] font-medium text-foreground">{swatch.name}</p>
                    <p className="font-mono text-[10.5px] text-muted-foreground">
                      {panel.mode === "light" ? swatch.light : swatch.dark}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="docs-prose mt-10">
        <h2>语义化令牌</h2>
        <p>
          请使用语义变量而不是写死的颜色值。悬停填充、柔和底色、边框与焦点环等派生状态都通过{" "}
          <code>color-mix()</code> 从这些基础令牌生成。
        </p>
      </div>

      <div className="mt-5 overflow-x-auto rounded-[10px] border border-border bg-background shadow-[var(--yl-shadow-xs)]">
        <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border bg-surface">
              {["名称", "CSS 变量", "浅色", "深色", "用途"].map((heading) => (
                <th key={heading} scope="col" className="px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {swatches.map((swatch) => (
              <tr key={swatch.token} className="border-b border-border last:border-b-0">
                <td className="px-4 py-3 align-middle">
                  <span className="inline-flex items-center gap-2 font-medium text-foreground">
                    <span
                      className="size-4 rounded-[4px] border border-border"
                      style={{ backgroundColor: `var(${swatch.token})` }}
                      aria-hidden="true"
                    />
                    {swatch.name}
                  </span>
                </td>
                <td className="px-4 py-3 align-middle">
                  <code className="font-mono text-[12px] text-muted-foreground">{swatch.token}</code>
                </td>
                <td className="px-4 py-3 align-middle font-mono text-[12px] text-muted-foreground">{swatch.light}</td>
                <td className="px-4 py-3 align-middle font-mono text-[12px] text-muted-foreground">{swatch.dark}</td>
                <td className="px-4 py-3 align-middle text-[13px] text-muted-foreground">{swatch.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="docs-prose mt-10">
        <h2>派生令牌</h2>
        <p>
          组件不会写死状态色。以下变量由当前语义色自动计算，因此覆盖 <code>--yl-primary</code>{" "}
          时，所有柔和背景、边框与焦点环都会同步更新：
        </p>
        <ul>
          <li>
            <code>--yl-primary-soft</code>、<code>--yl-primary-subtle</code>、<code>--yl-primary-border</code>、
            <code>--yl-primary-hover</code>、<code>--yl-primary-active</code>
          </li>
          <li>
            <code>--yl-ring</code> —— 由主色派生的焦点环颜色。
          </li>
          <li>
            <code>--yl-destructive-soft</code>、<code>--yl-destructive-subtle</code>、<code>--yl-destructive-border</code>、
            <code>--yl-destructive-hover</code>
          </li>
          <li>
            <code>--yl-success-soft</code>、<code>--yl-warning-soft</code>、<code>--yl-info-soft</code>
          </li>
        </ul>

        <h2>强调色预设</h2>
        <p>
          <code>ylui</code> 导出六套强调色预设，每套都包含经过可读性校验的浅色与深色主色及前景色组合。使用{" "}
          <code>createThemeCSS(&#123; accent: &quot;blue&quot; &#125;)</code> 应用预设，或通过覆盖令牌构建自己的配色。
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {accentNames.map((name) => {
          const preset = accentPresets[name];
          return (
            <div key={name} className="rounded-[10px] border border-border bg-surface p-4 shadow-[var(--yl-shadow-xs)]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[13px] font-medium text-foreground">{preset.label}</p>
                <code className="font-mono text-[11px] text-muted-foreground">{name}</code>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {(
                  [
                    { mode: "light", ...preset.light },
                    { mode: "dark", ...preset.dark },
                  ] as const
                ).map((variant) => (
                  <div
                    key={variant.mode}
                    data-theme={variant.mode}
                    className="rounded-[8px] border border-border bg-background p-2.5"
                  >
                    <div
                      className="flex h-9 items-center justify-center rounded-[5px] text-[12px] font-medium"
                      style={{ backgroundColor: variant.primary, color: variant.primaryForeground }}
                    >
                      按钮
                    </div>
                    <p className="mt-2 font-mono text-[10.5px] text-muted-foreground">{variant.primary}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="docs-prose mt-10">
        <h2>使用建议</h2>
        <ul>
          <li>
            <strong>一个主操作。</strong> 将 <code>--yl-primary</code> 留给视图中的主要操作，其余操作使用 secondary、outline 或 ghost 按钮。
          </li>
          <li>
            <strong>状态色要有明确含义。</strong> destructive、success、warning、info 只用于对应语义，并始终配合文字或图标。
          </li>
          <li>
            <strong>避免写死颜色。</strong> 在自定义组件中引用 <code>var(--yl-*)</code> 令牌，保持主题一致。
          </li>
          <li>
            <strong>同时检查两种模式。</strong> 在每个组件文档的实时预览中切换浅色与深色，确认表面、边框与焦点环的显示效果。
          </li>
        </ul>
      </div>

      <CodeBlock
        className="mt-6"
        title="custom-colors.css"
        language="css"
        code={`
@import "ylui/styles.css";

:root {
  --yl-primary: #0f766e;
  --yl-primary-foreground: #ffffff;
}

[data-theme="dark"] {
  --yl-primary: #2dd4bf;
  --yl-primary-foreground: #042f2e;
  --yl-background: #0a0f0f;
}
`}
      />
    </DocArticle>
  );
}
