import type { Metadata } from "next";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code,
  Layers,
  Palette,
  Sparkles,
} from "lucide-react";
import { Badge, Button, Card } from "ylui";

import { CodeBlock, CommandSnippet } from "@/components/code-block";
import { HeroShowcase } from "@/components/hero-showcase";
import { ThemeDuo } from "@/components/theme-duo";
import {
  componentCategories,
  componentMeta,
  getComponentsByCategory,
} from "@/lib/component-meta";
import { getDictionary } from "@/lib/i18n/config";

export const metadata: Metadata = {
  title: { absolute: "YLUI — 极简、一致、优雅的 React 组件库" },
  description:
    "YLUI 是一套面向 React 19 与 Next.js App Router 的现代化 UI 组件库，具备克制优雅的设计语言、完善的主题系统与完整中文文档。",
  alternates: { languages: { en: "/", "zh-CN": "/zh" } },
  openGraph: {
    title: "YLUI — 极简、一致、优雅的 React 组件库",
    description: "32 个生产级组件、浅色/深色/跟随系统主题、独立编译 CSS，并完整支持服务端组件。",
    locale: "zh_CN",
  },
};

const stats = [
  { value: String(componentMeta.length), label: "生产级组件" },
  { value: "3", label: "主题模式：浅色、深色、跟随系统" },
  { value: "0", label: "使用方无需配置 Tailwind" },
  { value: "100%", label: "带类型的 ESM，支持 Tree Shaking" },
];

const quickStartCode = `
import { Button, Card, CardContent, Input } from "ylui";
import "ylui/styles.css";

export default function Page() {
  return (
    <main className="mx-auto max-w-md py-24">
      <Card>
        <CardContent className="grid gap-3 p-6">
          <h1 className="text-lg font-semibold">欢迎回来</h1>
          <Input type="email" placeholder="you@company.com" />
          <Button className="w-full">继续</Button>
        </CardContent>
      </Card>
    </main>
  );
}
`;

const developerPoints = [
  "从一个带完整类型的 ESM 入口导入全部组件与 Hooks。",
  "只需引入一份编译好的样式表，Tailwind 完全可选。",
  "静态组件可留在服务端组件中，交互组件自带客户端边界。",
  "按模块输出的可 Tree Shaking 结构，配合克制的运行时依赖，让打包体积更轻盈。",
];

export default function ZhHomePage() {
  const t = getDictionary("zh");

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-14 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:px-12 lg:pt-24 lg:pb-28">
          <div className="max-w-2xl">
            <Badge variant="secondary" size="md" className="gap-1.5">
              <Sparkles className="size-3 text-[var(--yl-primary)]" aria-hidden="true" />
              v0.1.0 · React 19 组件库
            </Badge>

            <h1 className="mt-6 text-[44px] leading-[1.06] font-semibold tracking-[-0.045em] text-foreground sm:text-[58px] lg:text-[64px]">
              极简设计。
              <br />
              始终一致。
              <br />
              <span className="text-muted-foreground">优雅体验。</span>
            </h1>

            <p className="mt-6 max-w-xl text-[16px] leading-7 text-muted-foreground sm:text-[17px]">
              YLUI 是一套现代化的 React 组件库，拥有克制的 Linear 风格设计语言、流畅的浅色与深色主题，以及一流的
              Next.js App Router 支持。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link href="/zh/docs/quick-start">
                  开始构建
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/zh/docs/components">浏览组件</Link>
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-[12px] font-medium tracking-[0.04em] text-muted-foreground uppercase">
                安装
              </span>
              <CommandSnippet command="npm install ylui" />
            </div>
          </div>

          <HeroShowcase />
        </div>
      </section>

      <section aria-label="YLUI 概览" className="border-b border-border bg-surface/40">
        <dl className="mx-auto grid w-full max-w-[1440px] grid-cols-2 divide-x divide-y divide-border lg:grid-cols-4 lg:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-7 sm:px-8 lg:px-10">
              <dd className="text-[26px] leading-none font-semibold tracking-[-0.035em] text-foreground sm:text-[30px]">
                {stat.value}
              </dd>
              <dt className="mt-2 text-[12.5px] leading-5 text-muted-foreground">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-medium tracking-[0.08em] text-[var(--yl-primary)] uppercase">
            为什么选择 YLUI
          </p>
          <h2 className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[38px]">
            经得起推敲的细节，为生产环境而设计。
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
            精简而连贯的 API 表面，构建在无障碍原语之上——让团队把时间花在打磨产品，而不是反复重造表单控件。
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <Card className="overflow-hidden bg-surface lg:col-span-2">
            <div className="grid h-full gap-6 p-6 sm:p-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <span className="inline-flex size-9 items-center justify-center rounded-[8px] border border-border bg-background text-[var(--yl-primary)]">
                  <Palette className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                  不会闪烁的主题系统
                </h3>
                <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                  语义化 CSS 变量驱动浅色、深色与跟随系统主题。ThemeScript 在首屏绘制前应用已保存的偏好，ThemeProvider
                  则让 DOM、多标签页与系统主题保持同步。
                </p>
                <p className="mt-3 font-mono text-[11.5px] text-muted-foreground">
                  {'<html data-theme="system">'}
                </p>
              </div>
              <ThemeDuo locale="zh" />
            </div>
          </Card>

          <Card className="bg-surface">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <span className="inline-flex size-9 items-center justify-center rounded-[8px] border border-border bg-background text-[var(--yl-primary)]">
                <Layers className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                默认面向服务端组件
              </h3>
              <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                Card、Badge、Input 等静态组件直接在服务端渲染，只有交互模块标记为客户端组件，入口不会把整页强制拖入客户端包。
              </p>
              <div className="mt-auto grid gap-2 pt-6">
                {[
                  { name: "Card", mode: "服务端组件", variant: "secondary" as const },
                  { name: "Input", mode: "服务端组件", variant: "secondary" as const },
                  { name: "Dialog", mode: "use client", variant: "primary" as const },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between gap-3 rounded-[6px] border border-border bg-background px-3 py-2 font-mono text-[11.5px]"
                  >
                    <span className="text-foreground">{row.name}</span>
                    <Badge variant={row.variant} size="sm" className="font-sans">
                      {row.mode}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="bg-surface">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <span className="inline-flex size-9 items-center justify-center rounded-[8px] border border-border bg-background text-[var(--yl-primary)]">
                <Accessibility className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                无障碍融入实现
              </h3>
              <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                复杂交互由 Radix 原语驱动。焦点陷阱、roving tabindex、首字母检索、Escape 处理与 ARIA
                关联全部内置，并配有测试。
              </p>
              <ul className="mt-auto grid gap-2 pt-5 text-[12.5px] text-muted-foreground">
                {["关闭后焦点回到触发元素", "菜单与对话框优先支持键盘", "动画尊重减少动态效果偏好"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="size-3.5 text-[var(--yl-success)]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card className="bg-surface">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <span className="inline-flex size-9 items-center justify-center rounded-[8px] border border-border bg-background text-[var(--yl-primary)]">
                <Code className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                一份样式表，无需 Tailwind
              </h3>
              <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                引入一次编译好的 CSS 即可使用。组件样式位于 <code className="font-mono text-[12px] text-foreground">components</code>{" "}
                级联层，Tailwind 工具类或你自己的 CSS 依然可以干净地覆盖。
              </p>
              <pre className="mt-auto overflow-x-auto rounded-[8px] border border-border bg-background p-3 font-mono text-[11.5px] leading-5 text-muted-foreground">
                <code>{'import "ylui/styles.css";'}</code>
              </pre>
            </div>
          </Card>

          <Card className="bg-surface">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <span className="inline-flex size-9 items-center justify-center rounded-[8px] border border-border bg-background text-[var(--yl-primary)]">
                <Braces className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                类型完整，可 Tree Shaking
              </h3>
              <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                严格的 TypeScript 属性类型、ESM 模块以及仅限 CSS 的副作用声明。只导入 Button 时，DataTable 与
                Command 不会被带入产物。
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {["ESM", "内置 .d.ts", "sideEffects 仅 CSS", "支持 React 19"].map((tag) => (
                  <Badge key={tag} variant="outline" size="sm" className="font-mono">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14 lg:px-12 lg:py-28">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-[12px] font-medium tracking-[0.08em] text-[var(--yl-primary)] uppercase">
              组件
            </p>
            <h2 className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[38px]">
              所需的一切，恰到好处。
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
              每个组件都附带完整类型、键盘支持、禁用与加载状态、明暗主题适配，以及独立的中文文档页——包含实时预览、可复制代码与完整
              API 说明。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/zh/docs/components">
                  浏览全部 32 个组件
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/zh/docs/theming">主题指南</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-8">
            {componentCategories.map((category) => (
              <div key={category.name}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-foreground">
                    {t.categoryNames[category.name]}
                  </h3>
                  <span className="text-[11px] text-muted-foreground">
                    {getComponentsByCategory(category.name).length} 个组件
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] text-muted-foreground">
                  {t.categoryDescriptions[category.name]}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {getComponentsByCategory(category.name).map((item) => (
                    <Link
                      key={item.slug}
                      href={`/zh/docs/components/${item.slug}`}
                      className="group inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-border bg-background px-3 text-[13px] font-medium text-muted-foreground shadow-[var(--yl-shadow-xs)] outline-none transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)]"
                    >
                      {item.name}
                      <ArrowUpRight
                        className="size-3 text-muted-foreground/60 transition-colors group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-28">
        <div className="max-w-xl">
          <p className="text-[12px] font-medium tracking-[0.08em] text-[var(--yl-primary)] uppercase">
            开发体验
          </p>
          <h2 className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[38px]">
            两次 import，从安装到界面。
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
            无需配置文件、无需强制的 Provider 仪式感，也没有 CSS-in-JS 运行时。安装包、引入一次样式表，就可以在
            Next.js 或 React 应用中直接组合无障碍组件。
          </p>
          <ul className="mt-6 grid gap-3">
            {developerPoints.map((point) => (
              <li key={point} className="flex gap-3 text-[14px] leading-6 text-muted-foreground">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--yl-success-soft)] text-[var(--yl-success)]">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link href="/zh/docs/installation">
                安装指南
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/zh/docs/customization">自定义指南</Link>
            </Button>
          </div>
        </div>

        <div className="min-w-0">
          <CodeBlock code={quickStartCode} title="app/page.tsx" language="tsx" />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <div className="relative overflow-hidden rounded-[16px] border border-border bg-surface px-6 py-14 text-center shadow-[var(--yl-shadow-sm)] sm:px-10">
          <div className="docs-grid-fade pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <h2 className="text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[38px]">
              用 YLUI 构建优雅的产品界面。
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-7 text-muted-foreground">
              从快速开始指南入手，浏览全部组件，或者通过主题令牌与 CSS 变量把 YLUI 打造成你的专属设计系统。
            </p>
            <div className="mt-6">
              <CommandSnippet command="npm install ylui" />
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button size="lg" asChild>
                <Link href="/zh/docs/quick-start">
                  快速开始
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/zh/docs/components">查看组件</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
