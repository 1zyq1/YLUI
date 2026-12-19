import type { Metadata } from "next";

import { QuickStartDemo } from "@/components/demos/quick-start-demo";
import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { ComponentPreview } from "@/components/component-preview";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "快速开始",
  description: "安装 YLUI、引入样式表，并在几分钟内构建你的第一个中文界面。",
  alternates: { languages: { en: "/docs/quick-start", "zh-CN": "/zh/docs/quick-start" } },
};

const quickStartCode = `
"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  Button, Card, CardContent, CardDescription, CardHeader, CardTitle,
  Input, Label,
} from "ylui";

export function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>订阅产品动态</CardTitle>
        <CardDescription>获取版本说明与新组件发布通知。</CardDescription>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="size-4 text-success" aria-hidden="true" />
            订阅成功，我们会将最新动态发送至 {email}。
          </p>
        ) : (
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-1.5">
              <Label htmlFor="email">邮箱地址</Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              订阅
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
`;

const themeCode = `
import type { ReactNode } from "react";
import { ThemeProvider, ThemeScript, TooltipProvider, ToastProvider } from "ylui";
import "ylui/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <ThemeScript />
        <ThemeProvider defaultTheme="system">
          <TooltipProvider>
            <ToastProvider>{children}</ToastProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
`;

export default function ZhQuickStartPage() {
  return (
    <DocArticle>
      <DocHeader
        eyebrow="开始使用"
        title="快速开始"
        description="从空的 React 或 Next.js 项目出发，在几分钟内构建一个精致、可切换主题的界面。"
      />

      <div className="docs-prose mt-8">
        <h2>1. 安装依赖包</h2>
        <CodeBlock code="npm install ylui" title="终端" />

        <h2>2. 引入编译后的样式表</h2>
        <p>
          在根布局或应用入口添加一次引入即可。YLUI 将全部组件样式打包为单个编译后的 CSS 文件，你不需要 Tailwind CSS 或 CSS-in-JS 运行时。
        </p>
        <CodeBlock code={`import "ylui/styles.css";`} title="app/layout.tsx" language="tsx" />

        <h2>3. 使用组件构建界面</h2>
        <p>
          从包入口导入组件。下面的示例是一个客户端组件，因为它需要管理表单状态。<code>Card</code>、<code>Input</code>、
          <code>Label</code> 与 <code>Button</code> 可以直接组合，无需任何额外 Provider。
        </p>
        <div className="not-prose mt-5">
          <ComponentPreview code={quickStartCode} minHeight={430}>
            <QuickStartDemo />
          </ComponentPreview>
        </div>

        <h2>4. 添加浅色、深色与跟随系统主题</h2>
        <p>
          使用 <code>ThemeProvider</code> 包裹应用，并在 <code>&lt;body&gt;</code> 顶部渲染一次 <code>ThemeScript</code>。
          脚本会在首屏绘制前应用已保存的主题，Provider 则让 <code>&lt;html&gt;</code> 上的 <code>data-theme</code>{" "}
          与 localStorage 及操作系统偏好保持同步。
        </p>
        <CodeBlock code={themeCode} title="app/layout.tsx" language="tsx" />

        <Callout tone="tip">
          <strong>使用 Next.js App Router？</strong> 将 <code>ThemeScript</code> 留在根布局中，并为 <code>&lt;html&gt;</code>{" "}
          添加 <code>suppressHydrationWarning</code>。<code>Card</code>、<code>Badge</code> 等静态组件可在服务端组件中渲染；
          <code>Dialog</code>、<code>Tabs</code> 等交互组件会自动声明客户端边界。
        </Callout>

        <h2>5. 打造你的专属风格</h2>
        <p>
          覆盖语义化 CSS 变量、使用 <code>createThemeCSS</code> 应用预设强调色，或通过 <code>className</code> 自定义单个组件。
          接下来可以继续阅读以下中文指南：
        </p>
        <ul>
          <li>
            <a href="/zh/docs/theming">主题</a> —— 浅色、深色、跟随系统与自定义令牌。
          </li>
          <li>
            <a href="/zh/docs/components">组件</a> —— 实时预览与完整中文 API 参考。
          </li>
          <li>
            <a href="/zh/docs/customization">自定义</a> —— 类名合并、<code>asChild</code> 与传送门容器。
          </li>
        </ul>
      </div>
    </DocArticle>
  );
}
