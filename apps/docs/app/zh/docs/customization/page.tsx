import type { Metadata } from "next";

import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "自定义",
  description: "通过 className、asChild、CSS 变量、data 属性、传送门容器与受控状态 Hook 自定义 YLUI 组件。",
  alternates: { languages: { en: "/docs/customization", "zh-CN": "/zh/docs/customization" } },
};

const classNameCode = `
import { Button, cn } from "ylui";

export function Actions({ isActive, label }: { isActive: boolean; label: string }) {
  return (
    <div className="flex gap-2">
      {/* 后写的 Tailwind 工具类会覆盖组件样式 */}
      <Button className="w-full">占满整行</Button>
      <Button className="px-6">更宽的内边距</Button>

      {/* 合并条件类名，避免 Tailwind 冲突 */}
      <span className={cn("rounded-md px-2", isActive ? "bg-primary-soft text-primary" : "text-muted-foreground")}>
        {label}
      </span>
    </div>
  );
}
`;

const asChildCode = `
import Link from "next/link";
import { Button } from "ylui";

export function Navigation() {
  return (
    <div className="flex gap-2">
      <Button asChild>
        <Link href="/zh/docs">阅读文档</Link>
      </Button>
      <Button asChild variant="outline">
        <a href="https://example.com" target="_blank" rel="noreferrer">
          外部链接
        </a>
      </Button>
    </div>
  );
}
`;

const dataAttributeCode = `
/* YLUI 组件暴露的状态钩子属性 */
.yl-tabs__trigger[data-state="active"] { /* ... */ }
.yl-dialog__content[data-state="open"] { /* ... */ }
.yl-accordion__trigger[data-state="open"] { /* ... */ }
.yl-checkbox[data-state="checked"] { /* ... */ }

/* 只覆盖某个组件实例的令牌，不影响其他组件 */
.my-promo-card {
  --yl-surface: #f7f5ff;
  border-color: var(--yl-primary-border);
}
`;

const portalCode = `
"use client";

import { useState, type ReactNode } from "react";
import { PortalContainerProvider } from "ylui";

export function Preview({ children }: { children: ReactNode }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);

  return (
    <div ref={setHost} data-theme="dark" className="relative rounded-xl border p-6">
      {host ? (
        <PortalContainerProvider container={host}>{children}</PortalContainerProvider>
      ) : (
        children
      )}
    </div>
  );
}
`;

const customComponentCode = `
"use client";

import { Slider, useControllableState } from "ylui";

interface PriceRangeProps {
  value?: number[];
  defaultValue?: number[];
  onChange?: (value: number[]) => void;
}

export function PriceRange({ value, defaultValue = [20, 80], onChange }: PriceRangeProps) {
  const [range, setRange] = useControllableState<number[]>({
    prop: value,
    defaultProp: defaultValue,
    onChange,
  });

  return (
    <div className="grid gap-2">
      <div className="flex justify-between text-sm">
        <span>价格区间</span>
        <span className="text-muted-foreground">¥{range[0]} – ¥{range[1]}</span>
      </div>
      <Slider
        aria-label="价格区间"
        thumbLabels={["最低价格", "最高价格"]}
        value={range}
        min={0}
        max={100}
        step={5}
        onValueChange={setRange}
      />
    </div>
  );
}
`;

const tailwindCode = `
/* app/globals.css — Tailwind CSS 4 + YLUI */
@import "tailwindcss";
@import "ylui/styles.css";

@theme inline {
  --color-background: var(--yl-background);
  --color-foreground: var(--yl-foreground);
  --color-primary: var(--yl-primary);
  --color-muted: var(--yl-muted);
  --color-muted-foreground: var(--yl-muted-foreground);
  --color-border: var(--yl-border);
  --radius-lg: var(--yl-radius-lg);
}
`;

export default function ZhCustomizationPage() {
  return (
    <DocArticle>
      <DocHeader
        eyebrow="设计基础"
        title="自定义"
        description="YLUI 为扩展而设计，而不是要求你层层包装。你可以用类名微调任意实例、用 asChild 替换元素、用 CSS 变量定制主题，或基于 YLUI 原语与 Hooks 构建自己的组件。"
      />

      <div className="docs-prose mt-8">
        <h2>使用 className 调整样式</h2>
        <p>
          每个组件都接受 <code>className</code>，并通过 <code>cn()</code>（基于 <code>clsx</code> 与{" "}
          <code>tailwind-merge</code>）与内部类名合并。YLUI 组件样式位于 <code>components</code> 级联层，因此 Tailwind
          工具类或你自己的非分层 CSS 无需 <code>!important</code> 就可以覆盖它们。
        </p>
        <CodeBlock code={classNameCode} title="components/actions.tsx" language="tsx" />

        <h2>使用 asChild 组合元素</h2>
        <p>
          渲染按钮或链接的组件支持 <code>asChild</code>。它不会在按钮里嵌套一个锚点，而是把 YLUI 的属性与类名合并到你的子元素上，
          既保持合法的 HTML 结构，也保留路由库的原生导航行为。
        </p>
        <CodeBlock code={asChildCode} title="components/navigation.tsx" language="tsx" />
        <Callout tone="info">
          <strong>服务端组件提示：</strong> <code>Button</code> 属于客户端组件，因为它需要支持加载与组合状态。但你仍可以在服务端组件中渲染它，
          并把 Next.js 的 <code>Link</code> 作为子元素传入——链接会自动在客户端边界内渲染。
        </Callout>

        <h2>状态属性与 data 钩子</h2>
        <p>
          YLUI 组件通过 data 属性暴露状态，而不是依赖内部类名。你可以在样式表中或 Tailwind 任意变体中直接使用它们。
          在单个实例上覆盖令牌，只会影响该组件及其子树。
        </p>
        <CodeBlock code={dataAttributeCode} title="custom.css" language="css" />

        <h2>与 Tailwind CSS 集成</h2>
        <p>
          Tailwind 是可选的。如果项目已使用 Tailwind CSS 4，请在 YLUI 之前引入 Tailwind，并把语义令牌映射到 Tailwind 主题，
          这样 <code>bg-surface</code>、<code>text-muted-foreground</code> 等工具类也会跟随 YLUI 主题变化。
        </p>
        <CodeBlock code={tailwindCode} title="app/globals.css" language="css" />
        <p>
          YLUI 的样式位于 <code>@layer components</code>，Tailwind 工具类位于 <code>@layer utilities</code>，因此两者作用于同一属性时工具类始终优先；
          Tailwind 的 preflight 位于 <code>@layer base</code>，不会破坏组件样式。
        </p>

        <h2>传送门容器</h2>
        <p>
          对话框、菜单、气泡、选择器、工具提示与右键菜单都通过传送门渲染，默认挂载到 <code>document.body</code>。
          在子树外包裹 <code>PortalContainerProvider</code> 可以把传送门重定向到你指定的元素，适合局部主题预览、嵌入式组件或 Shadow DOM。
          <code>DialogContent</code>、<code>DropdownMenuContent</code> 等组件也直接支持 <code>container</code> 属性。
        </p>
        <CodeBlock code={portalCode} title="components/preview.tsx" language="tsx" />

        <h2>构建自定义组件</h2>
        <p>
          使用导出的 Hooks 可以让自定义控件拥有与 YLUI 一致的行为。<code>useControllableState</code> 让组件同时支持受控（
          <code>value</code> + <code>onChange</code>）与非受控（<code>defaultValue</code>）模式，与 YLUI 的 API 风格保持一致。
        </p>
        <CodeBlock code={customComponentCode} title="components/price-range.tsx" language="tsx" />

        <h2>自定义设计令牌</h2>
        <p>
          所有非颜色令牌同样是 CSS 变量：间距、圆角、控件高度、阴影、动效时长、z-index 层级与字体。按需调整即可：
        </p>
        <CodeBlock
          title="tokens.css"
          language="css"
          code={`
:root {
  --yl-radius-unit: 5px;          /* sm 5px · md 7.5px · lg 12.5px · xl 15px */
  --yl-control-md: 38px;          /* 按钮、输入框与选择器的默认高度 */
  --yl-duration-fast: 100ms;      /* 悬停与聚焦过渡 */
  --yl-duration-normal: 180ms;    /* 面板、手风琴与开关滑块 */
  --yl-shadow-md: 0 10px 30px -10px rgb(0 0 0 / 0.16);
  --yl-font-sans: "Inter", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  --yl-font-mono: "JetBrains Mono", ui-monospace, monospace;
}
`}
        />

        <h2>复用变体样式</h2>
        <p>
          当需要在不同元素上复用相同的视觉语言时，可以导出 <code>buttonVariants</code>、<code>badgeVariants</code> 等变体函数：
        </p>
        <CodeBlock
          title="components/action-link.tsx"
          language="tsx"
          code={`
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants, cn } from "ylui";

export function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
      {children}
    </Link>
  );
}
`}
        />
      </div>
    </DocArticle>
  );
}
