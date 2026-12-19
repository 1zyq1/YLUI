import type { Metadata } from "next";

import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";
import { InstallTabs } from "@/components/install-tabs";

export const metadata: Metadata = {
  title: "安装",
  description: "安装 ylui、引入编译后的样式表，并在 Next.js、Vite 或任意 React 19 应用中完成配置。",
  alternates: { languages: { en: "/docs/installation", "zh-CN": "/zh/docs/installation" } },
};

const nextLayoutCode = `
import type { ReactNode } from "react";
import { ThemeProvider, ThemeScript, ToastProvider, TooltipProvider } from "ylui";
import "ylui/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <ThemeScript />
        <ThemeProvider defaultTheme="system">
          <TooltipProvider delayDuration={200}>
            <ToastProvider>{children}</ToastProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
`;

const nextPageCode = `
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "ylui";

export default function Page() {
  return (
    <main className="mx-auto max-w-xl p-8">
      <Card>
        <CardHeader>
          <CardTitle>服务端渲染的卡片</CardTitle>
          <CardDescription>这段结构在服务端完成渲染。</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-3">
          <Badge variant="success">零客户端 JavaScript</Badge>
          <Button>可交互按钮</Button>
        </CardContent>
      </Card>
    </main>
  );
}
`;

const viteCode = `
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, ToastProvider, TooltipProvider } from "ylui";
import "ylui/styles.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system">
      <TooltipProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>,
);
`;

const importCode = `
import { Button, Card, CardContent, Input } from "ylui";
import "ylui/styles.css";

export function Example() {
  return (
    <Card>
      <CardContent className="grid gap-3 p-6">
        <Input placeholder="you@company.com" />
        <Button>继续</Button>
      </CardContent>
    </Card>
  );
}
`;

export default function ZhInstallationPage() {
  return (
    <DocArticle>
      <DocHeader
        eyebrow="开始使用"
        title="安装"
        description="将 YLUI 添加到 Next.js App Router 项目、Vite React 应用或任意 React 19 工程中。这个包仅提供 ESM 并自带编译后的 CSS，无需额外构建配置。"
      />

      <div className="docs-prose mt-8">
        <h2>安装依赖包</h2>
        <p>
          使用你偏好的包管理器安装 <code>ylui</code>。React 19 与 React DOM 19 声明为 peer dependencies，不会被打包进组件库。
        </p>
        <div className="not-prose mt-5">
          <InstallTabs />
        </div>
        <Callout tone="info">
          npm 7 及以上会自动安装 peer dependencies。使用 pnpm 时，如果应用中尚未声明 React 19，请先将其加入项目依赖。
        </Callout>

        <h2>引入一次样式表</h2>
        <p>
          在应用入口引入一次 <code>ylui/styles.css</code>。该文件包含 CSS 自定义属性形式的设计令牌、基础工具类以及全部组件样式，
          并统一归入 <code>components</code> 级联层。
        </p>
        <CodeBlock code={`import "ylui/styles.css";`} title="app/layout.tsx" language="tsx" />
        <Callout tone="tip">
          <strong>无需安装 Tailwind CSS。</strong> 使用 YLUI 不要求配置 Tailwind 或 PostCSS。如果项目已经在使用 Tailwind CSS 4，
          它可以与编译后的样式表配合工作，工具类能够干净地覆盖组件样式。
        </Callout>

        <h2>Next.js App Router</h2>
        <p>
          在 <code>&lt;body&gt;</code> 顶部渲染一次 <code>ThemeScript</code>，并用 <code>ThemeProvider</code> 包裹应用。
          由于内联脚本会在 React 水合前设置 <code>data-theme</code>，请为 <code>&lt;html&gt;</code> 添加{" "}
          <code>suppressHydrationWarning</code>。
        </p>
        <CodeBlock code={nextLayoutCode} title="app/layout.tsx" language="tsx" />
        <p>
          现在可以在服务端组件中直接使用 <code>Card</code>、<code>Badge</code>、<code>Input</code>、<code>Skeleton</code>{" "}
          等静态组件；<code>Dialog</code>、<code>Tabs</code>、<code>DataTable</code> 等交互组件已标记为客户端模块，
          从同一个包入口导入即可，无需额外包装。
        </p>
        <CodeBlock code={nextPageCode} title="app/page.tsx" language="tsx" />
        <Callout tone="warning">
          <strong>事件处理函数应放在客户端组件中。</strong> 如果你需要传递 <code>onClick</code> 或管理状态，请像使用任意
          React 组件一样，在该文件顶部添加 <code>&quot;use client&quot;</code>。
        </Callout>

        <h2>Vite 或其他 React 19 应用</h2>
        <p>
          在根渲染处包裹可选 Provider。<code>ThemeProvider</code> 仅在需要切换主题时使用，<code>TooltipProvider</code>{" "}
          用于工具提示，<code>ToastProvider</code> 用于 <code>useToast</code> Hook。
        </p>
        <CodeBlock code={viteCode} title="src/main.tsx" language="tsx" />

        <h2>使用组件</h2>
        <CodeBlock code={importCode} title="components/example.tsx" language="tsx" />

        <h2>包格式</h2>
        <ul>
          <li>
            <strong>仅 ESM</strong>：单一带类型的入口与基于 <code>import</code> 的导出；现代 React 19 工具链无需 CommonJS 构建。
          </li>
          <li>
            <strong>编译后的 CSS</strong>：通过 <code>ylui/styles.css</code> 导出；React 与 React DOM 永远不会被打包。
          </li>
          <li>
            <strong>可 Tree Shaking</strong>：按组件拆分的模块输出，仅 CSS 声明在 <code>sideEffects</code> 中，打包器会移除未使用的组件。
          </li>
          <li>
            <strong>内置类型</strong>：全部属性、组件 ref 与导出的工具函数均附带声明文件。
          </li>
        </ul>

        <h2>常见问题</h2>
        <h3>样式没有生效</h3>
        <p>
          确认渲染应用的入口文件中包含 <code>import &quot;ylui/styles.css&quot;</code>。如果打包器限制了从依赖包引入 CSS，
          请在 CSS 处理规则中允许 <code>ylui</code>。
        </p>
        <h3>首屏主题闪烁</h3>
        <p>
          将 <code>ThemeScript</code> 放在 Provider 之前，并保留 <code>&lt;html&gt;</code> 上的{" "}
          <code>suppressHydrationWarning</code>。它的 <code>storageKey</code> 与 <code>defaultTheme</code> 应与{" "}
          <code>ThemeProvider</code> 保持一致。
        </p>
        <h3>组件提示 Hooks 或事件处理函数错误</h3>
        <p>
          <code>Button</code>、<code>Dialog</code>、<code>DataTable</code> 等交互组件属于客户端组件。如果父级服务端组件向它们传递事件处理函数，
          请把该用法移动到标记了 <code>&quot;use client&quot;</code> 的文件中。
        </p>
      </div>
    </DocArticle>
  );
}
