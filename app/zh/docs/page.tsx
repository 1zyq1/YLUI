import type { Metadata } from "next";
import Link from "next/link";
import { Accessibility, ArrowRight, Braces, Layers, Palette, Sparkles } from "lucide-react";
import { Badge, Button, Card } from "ylui";

import { DocArticle, DocHeader } from "@/components/doc-shell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "介绍",
  description: "了解 YLUI 是什么、设计原则、包含的内容以及环境要求。",
  alternates: { languages: { en: "/docs", "zh-CN": "/zh/docs" } },
};

const principles = [
  { title: "默认极简", description: "中性表面、利落的一像素边框与克制的强调色，让界面保持安静、清晰、易读。", icon: Sparkles },
  { title: "令牌保证一致", description: "颜色、圆角、间距、排版、阴影与动效都来自同一套语义化令牌，由所有组件共享。", icon: Palette },
  { title: "无障碍融入实现", description: "焦点管理、键盘导航、ARIA 关联与减少动态效果支持都内置于组件原语之中。", icon: Accessibility },
  { title: "面向现代 React", description: "React 19、服务端组件、严格 TypeScript、ESM 与 Tree Shaking 都是一等公民。", icon: Layers },
];

const included = [
  { label: "组件", value: "32", href: "/zh/docs/components" },
  { label: "Hooks", value: "5", href: "/zh/docs/hooks" },
  { label: "主题模式", value: "3", href: "/zh/docs/theming" },
  { label: "所需样式表", value: "1", href: "/zh/docs/installation" },
];

export default function ZhIntroductionPage() {
  return (
    <DocArticle>
      <DocHeader
        eyebrow="开始使用"
        title="一套以组件库形式呈现的设计系统。"
        description="YLUI 是面向注重细节的产品团队的现代化 React 19 UI 库。它将克制的 Linear 与 Vercel 风格美学、无障碍原语、语义化设计令牌以及流畅的浅色、深色与跟随系统主题融为一体。"
      />

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button asChild>
          <Link href="/zh/docs/quick-start">
            快速开始
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/zh/docs/installation">安装指南</Link>
        </Button>
        <Badge variant="secondary" className="ml-1 font-mono">
          v{siteConfig.version}
        </Badge>
      </div>

      <div className="docs-prose mt-10">
        <h2>什么是 YLUI？</h2>
        <p>
          YLUI 提供几乎每个应用都需要的组件——按钮、输入框、对话框、菜单、表格、日期控件等——并将它们设计为协调统一的一整套体系。每个组件都独立具备完整类型、无障碍支持与主题适配能力，同时遵循相同的视觉语法：4px
          间距、6px 默认圆角、克制的层次以及有目的的动效。
        </p>
        <p>
          整个库以单个 npm 包发布，包含编译后的 ESM 模块、完整的 TypeScript 声明以及一份独立的 CSS 文件。你的应用无需安装
          Tailwind CSS、CSS-in-JS 运行时或特定的状态管理库。
        </p>

        <h2>设计原则</h2>
        <div className="not-prose mt-5 grid gap-3 sm:grid-cols-2">
          {principles.map((principle) => {
            const Icon = principle.icon;
            return (
              <Card key={principle.title} className="bg-surface">
                <div className="p-5">
                  <span className="inline-flex size-8 items-center justify-center rounded-[6px] border border-border bg-background text-[var(--yl-primary)]">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 text-[14px] font-semibold tracking-[-0.01em] text-foreground">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-6 text-muted-foreground">{principle.description}</p>
                </div>
              </Card>
            );
          })}
        </div>

        <h2>包含哪些内容</h2>
        <div className="not-prose mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {included.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group rounded-[10px] border border-border bg-surface p-4 shadow-[var(--yl-shadow-xs)] outline-none transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)]"
            >
              <p className="text-[24px] leading-none font-semibold tracking-[-0.03em] text-foreground">{item.value}</p>
              <p className="mt-2 text-[12px] text-muted-foreground group-hover:text-foreground">{item.label}</p>
            </Link>
          ))}
        </div>

        <h2>架构一览</h2>
        <ul>
          <li>
            <strong>设计令牌</strong>以 TypeScript 对象统一定义，并生成语义化 CSS 自定义属性，例如 <code>--yl-primary</code> 与{" "}
            <code>--yl-radius-md</code>。
          </li>
          <li>
            <strong>主题状态</strong>存放在任意元素的 <code>data-theme</code> 上。<code>ThemeScript</code> 避免首屏闪烁，
            <code>ThemeProvider</code> 同步存储的偏好与系统主题变化。
          </li>
          <li>
            <strong>组件</strong>在库构建时引入各自的 CSS 模块；最终发布的包只暴露一份编译后的 <code>ylui/styles.css</code>，
            位于 <code>components</code> 级联层。
          </li>
          <li>
            <strong>复杂交互</strong>基于 Radix UI 原语与 cmdk；简单组件直接实现，保持精简的运行时体积。
          </li>
        </ul>

        <h2>环境要求</h2>
        <ul>
          <li>React 19 与 React DOM 19（声明为 peer dependencies）。</li>
          <li>支持 ESM 的构建工具，例如 Next.js、Vite、Webpack 5、Rspack 或 Parcel；建议使用 Node.js 20.9 或更高版本。</li>
          <li>
            支持 CSS 自定义属性、<code>color-mix()</code> 与 <code>light-dark()</code> 的现代浏览器（Chrome 123+、Edge 123+、
            Firefox 120+、Safari 17.5+）。
          </li>
        </ul>

        <div className="not-prose mt-8 flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link href="/zh/docs/installation">
              <Braces className="size-4" aria-hidden="true" />
              安装指南
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/zh/docs/components">浏览组件</Link>
          </Button>
        </div>
      </div>
    </DocArticle>
  );
}
