import type { Metadata } from "next";

import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "字体排版",
  description: "Geist Sans 与 Geist Mono 字号体系、字重及自定义字体令牌。",
  alternates: { languages: { en: "/docs/typography", "zh-CN": "/zh/docs/typography" } },
};

const scale = [
  { token: "4xl", px: "36px", leading: "2.5rem", tracking: "-0.03em", sample: "清晰设计，从容表达", heading: true },
  { token: "3xl", px: "30px", leading: "2.25rem", tracking: "-0.025em", sample: "清晰设计，从容表达", heading: true },
  { token: "2xl", px: "24px", leading: "2rem", tracking: "-0.02em", sample: "构建一致的界面体验", heading: true },
  { token: "xl", px: "20px", leading: "1.75rem", tracking: "-0.01em", sample: "构建一致的界面体验", heading: true },
  { token: "lg", px: "16px", leading: "1.5rem", tracking: "0", sample: "让每个组件像来自同一个家族", heading: false },
  { token: "md", px: "14px", leading: "1.25rem", tracking: "0", sample: "YLUI 是一套面向现代 React 应用的组件库。", heading: false },
  { token: "sm", px: "13px", leading: "1.25rem", tracking: "0.005em", sample: "用于标签、按钮与辅助说明等紧凑场景。", heading: false },
  { token: "xs", px: "12px", leading: "1rem", tracking: "0.01em", sample: "用于元信息、徽标与快捷键提示。", heading: false },
];

const weights = [
  { value: "400", name: "Regular", usage: "正文、菜单项、输入值" },
  { value: "500", name: "Medium", usage: "标签、按钮、表头、导航" },
  { value: "600", name: "Semibold", usage: "卡片标题、章节标题、页面标题" },
  { value: "700", name: "Bold", usage: "少量强调与营销标题" },
];

export default function ZhTypographyPage() {
  return (
    <DocArticle width="5xl">
      <DocHeader
        eyebrow="设计基础"
        title="字体排版"
        description="YLUI 默认面向 Geist Sans 与 Geist Mono 设计，并提供完整的系统字体回退。字号、行高、字距与字重全部由令牌统一管理，让所有组件拥有相同的阅读节奏。"
      />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-[12px] border border-border bg-surface p-6 shadow-[var(--yl-shadow-xs)]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[12px] font-medium tracking-[0.06em] text-muted-foreground uppercase">无衬线 Sans</p>
            <code className="font-mono text-[11px] text-muted-foreground">--yl-font-sans</code>
          </div>
          <p className="mt-4 text-[46px] leading-none font-semibold tracking-[-0.045em] text-foreground">Aa 界</p>
          <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
            Geist Sans 是专为界面设计的现代几何无衬线字体，在小字号下依然清晰，在大标题下保持克制。中文会自动回退到系统优质字体。
          </p>
          <p className="mt-3 text-[12px] text-muted-foreground">用于全部界面文字、正文与标题。</p>
        </div>

        <div className="rounded-[12px] border border-border bg-surface p-6 shadow-[var(--yl-shadow-xs)]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[12px] font-medium tracking-[0.06em] text-muted-foreground uppercase">等宽 Mono</p>
            <code className="font-mono text-[11px] text-muted-foreground">--yl-font-mono</code>
          </div>
          <p className="mt-4 font-mono text-[42px] leading-none font-medium tracking-[-0.04em] text-foreground">{"{ }"}</p>
          <p className="mt-4 font-mono text-[13px] leading-6 text-muted-foreground">
            npm install ylui
            <br />
            data-theme=&quot;dark&quot;
          </p>
          <p className="mt-3 text-[12px] text-muted-foreground">用于代码、令牌、快捷键与版本文本。</p>
        </div>
      </div>

      <div className="docs-prose mt-10">
        <h2>字号体系</h2>
        <p>
          每一级字号都提供尺寸、行高与字距三个 CSS 变量，例如 <code>--yl-text-md-size</code>、
          <code>--yl-text-md-leading</code> 与 <code>--yl-text-md-tracking</code>。
        </p>
      </div>

      <div className="mt-5 overflow-hidden rounded-[12px] border border-border bg-background shadow-[var(--yl-shadow-xs)]">
        {scale.map((step) => (
          <div
            key={step.token}
            className="grid gap-3 border-b border-border p-5 last:border-b-0 lg:grid-cols-[190px_1fr] lg:items-center"
          >
            <div>
              <p className="font-mono text-[12px] font-medium text-foreground">text-{step.token}</p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                {step.px} / {parseFloat(step.leading) * 16}px · {step.tracking}
              </p>
            </div>
            <p
              className="min-w-0 text-foreground"
              style={{
                fontSize: `var(--yl-text-${step.token}-size)`,
                lineHeight: `var(--yl-text-${step.token}-leading)`,
                letterSpacing: `var(--yl-text-${step.token}-tracking)`,
                fontWeight: step.heading ? 600 : 400,
                overflowWrap: "anywhere",
              }}
            >
              {step.sample}
            </p>
          </div>
        ))}
      </div>

      <div className="docs-prose mt-10">
        <h2>字重</h2>
        <p>四种字重覆盖全部界面需求：按钮、标签与导航使用 medium（500），标题使用 semibold（600），正文与数值使用 regular（400）。</p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {weights.map((weight) => (
          <div key={weight.value} className="rounded-[10px] border border-border bg-surface p-4 shadow-[var(--yl-shadow-xs)]">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[20px] tracking-[-0.02em] text-foreground" style={{ fontWeight: Number(weight.value) }}>
                {weight.name}
              </p>
              <code className="font-mono text-[11px] text-muted-foreground">
                --yl-font-weight-{weight.name.toLowerCase()}
              </code>
            </div>
            <p className="mt-1.5 text-[12.5px] text-muted-foreground">{weight.usage}</p>
          </div>
        ))}
      </div>

      <div className="docs-prose mt-10">
        <h2>字体栈与自定义字体</h2>
        <p>
          默认无衬线字体栈优先使用 Geist 与系统 UI 字体。中文等非拉丁字符会自动使用系统字体，也可以显式指定中文字体。只需设置一次字体令牌，所有组件都会跟随。
        </p>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <CodeBlock
          title="app/layout.tsx"
          language="tsx"
          code={`
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "ylui/styles.css";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN" className={GeistSans.variable + " " + GeistMono.variable}>
      <body>{children}</body>
    </html>
  );
}
`}
        />
        <CodeBlock
          title="globals.css"
          language="css"
          code={`
:root {
  --yl-font-sans: var(--font-geist-sans), "Geist", "PingFang SC",
    "Microsoft YaHei", ui-sans-serif, system-ui, sans-serif;
  --yl-font-mono: var(--font-geist-mono), "Geist Mono", ui-monospace, monospace;
}

/* 也可以只在某个子树使用自定义字体 */
[data-yl-theme="editorial"] {
  --yl-font-sans: "Noto Serif SC", "Songti SC", serif;
}
`}
        />
      </div>

      <div className="docs-prose mt-10">
        <h2>排版建议</h2>
        <ul>
          <li>
            <strong>控制行宽。</strong> 正文每行 30–40 个中文字符或 55–75 个英文字符最舒适，可使用 <code>max-w-2xl</code> 或{" "}
            <code>max-w-3xl</code>。
          </li>
          <li>
            <strong>有意识地使用字距。</strong> 大标题收紧字距，小字号略微放宽，YLUI 的字号令牌已内置对应值。
          </li>
          <li>
            <strong>不要跳过标题层级。</strong> 每页只保留一个 <code>h1</code>，兼顾 SEO 与读屏体验。
          </li>
          <li>
            <strong>优先使用令牌。</strong> 组件已为每个字号搭配好行高，避免随意写死像素值。
          </li>
        </ul>
      </div>
    </DocArticle>
  );
}
