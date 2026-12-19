import type { Metadata } from "next";

import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";
import { HooksPlayground } from "@/components/hooks-playground";

export const metadata: Metadata = {
  title: "Hooks",
  description: "YLUI Hooks：useTheme、useToast、useMediaQuery、useCopyToClipboard 与 useControllableState。",
  alternates: { languages: { en: "/docs/hooks", "zh-CN": "/zh/docs/hooks" } },
};

const returnRows: Record<string, [string, string][]> = {
  useTheme: [
    ["theme", '"light" | "dark" | "system" —— 已保存的主题偏好。'],
    ["resolvedTheme", '"light" | "dark" —— 应用系统偏好后的实际外观。'],
    ["systemTheme", '"light" | "dark" —— 当前操作系统的外观设置。'],
    ["setTheme(theme)", "设置并持久化主题偏好。"],
    ["toggleTheme()", "切换到当前实际外观的相反模式。"],
  ],
  useToast: [
    ["toast(options)", "推入一条通知，并返回生成的 id。"],
    ["dismiss(id?)", "按 id 关闭单条通知；省略参数时关闭全部通知。"],
  ],
  useMediaQuery: [["boolean", "媒体查询当前是否匹配；SSR 与首次水合时返回 false。"]],
  useCopyToClipboard: [
    ["copied", "成功复制后短暂为 true（由 timeout 控制）。"],
    ["error", "最近一次错误，或 null。"],
    ["copy(text)", "复制文本，成功时 Promise 解析为 true，失败为 false。"],
    ["reset()", "立即清空 copied 与 error，并取消计时器。"],
  ],
  useControllableState: [
    ["value", "传入受控 prop 时返回该值，否则返回内部状态。"],
    ["setValue(next)", "接受新值或更新函数 (previous) => next；跳过无变化的更新并触发 onChange。"],
  ],
};

function ReturnTable({ hook }: { hook: string }) {
  return (
    <div className="not-prose my-5 overflow-x-auto rounded-[10px] border border-border">
      <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
        <thead>
          <tr className="border-b border-border bg-surface">
            <th scope="col" className="w-[28%] px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase">返回值</th>
            <th scope="col" className="px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase">说明</th>
          </tr>
        </thead>
        <tbody>
          {returnRows[hook]?.map(([name, description]) => (
            <tr key={name} className="border-b border-border last:border-b-0">
              <td className="px-4 py-3 align-top">
                <code className="font-mono text-[12px] font-medium text-foreground">{name}</code>
              </td>
              <td className="px-4 py-3 align-top text-[13px] leading-5 text-muted-foreground">{description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const useThemeExample = `
"use client";

import { useTheme } from "ylui";

export function ThemeStatus() {
  const { theme, resolvedTheme, systemTheme, setTheme, toggleTheme } = useTheme();

  return (
    <div>
      <p>偏好：{theme}</p>
      <p>实际：{resolvedTheme}</p>
      <p>系统：{systemTheme}</p>
      <button onClick={toggleTheme}>切换主题</button>
      <button onClick={() => setTheme("system")}>跟随系统</button>
    </div>
  );
}
`;

const useToastExample = `
"use client";

import { Button, useToast } from "ylui";

export function SaveButton() {
  const { toast, dismiss } = useToast();

  return (
    <Button
      onClick={() => {
        const id = toast({
          title: "保存成功",
          description: "你的个人资料已更新。",
          variant: "success",
          action: { label: "撤销", onClick: () => console.log("撤销") },
        });
        console.log("通知 id:", id);
        // dismiss(id) 关闭单条通知；dismiss() 关闭全部通知。
      }}
    >
      保存
    </Button>
  );
}
`;

const useMediaQueryExample = `
"use client";

import { useMediaQuery } from "ylui";

export function ResponsiveNav() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <nav data-layout={isDesktop ? "horizontal" : "compact"}>
      {isDesktop ? "完整导航" : "紧凑菜单"}
      {prefersReducedMotion ? <span className="sr-only">已开启减少动态效果</span> : null}
    </nav>
  );
}
`;

const useCopyExample = `
"use client";

import { useCopyToClipboard } from "ylui";

export function CopyInstall() {
  const { copied, error, copy, reset } = useCopyToClipboard({
    timeout: 2000,
    onCopy: (text) => console.log("已复制", text),
    onError: (err) => console.error(err),
  });

  return (
    <div>
      <button onClick={() => void copy("npm install ylui")}>
        {copied ? "已复制！" : "复制"}
      </button>
      {error ? <button onClick={reset}>重试</button> : null}
    </div>
  );
}
`;

const useControllableExample = `
"use client";

import { useControllableState } from "ylui";

interface CounterProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
}

export function Counter({ value, defaultValue = 0, onChange }: CounterProps) {
  const [count, setCount] = useControllableState<number>({
    prop: value,
    defaultProp: defaultValue,
    onChange,
  });

  return (
    <button onClick={() => setCount((previous) => previous + 1)}>
      计数：{count}
    </button>
  );
}
`;

export default function ZhHooksPage() {
  return (
    <DocArticle width="5xl">
      <DocHeader
        eyebrow="Hooks"
        title="Hooks"
        description="YLUI 导出五个专注的 Hook，用于驱动自身的 Provider 与组件，同样适合在你的业务代码中直接使用。下面的演示全部可实时交互。"
      />

      <div className="mt-8">
        <HooksPlayground />
      </div>

      <div className="docs-prose mt-10">
        <h2 id="use-theme">useTheme</h2>
        <p>
          访问最近的 <code>ThemeProvider</code>，用于读取保存的主题偏好、实际外观与系统设置，或在任意客户端组件中切换主题。在 Provider 外调用会抛出清晰的错误提示。
        </p>
        <CodeBlock
          title="函数签名"
          language="ts"
          code={`function useTheme(): {
  theme: "light" | "dark" | "system";
  resolvedTheme: "light" | "dark";
  systemTheme: "light" | "dark";
  setTheme: (theme: "light" | "dark" | "system") => void;
  toggleTheme: () => void;
};`}
        />
        <ReturnTable hook="useTheme" />
        <CodeBlock code={useThemeExample} title="components/theme-status.tsx" language="tsx" />

        <h2 id="use-toast">useToast</h2>
        <p>
          向最近的 <code>ToastProvider</code> 推入或关闭通知。通知在悬停与聚焦时暂停计时，最多堆叠 <code>maxToasts</code> 条，并可选携带一个操作按钮。每条通知都会以礼貌方式播报，不会抢走焦点。
        </p>
        <CodeBlock
          title="函数签名"
          language="ts"
          code={`function useToast(): {
  toast: (options: {
    title: string;
    description?: string;
    variant?: "default" | "success" | "error" | "warning" | "info";
    duration?: number;
    action?: { label: string; onClick?: () => void; altText?: string };
  }) => string;
  dismiss: (id?: string) => void;
};`}
        />
        <ReturnTable hook="useToast" />
        <CodeBlock code={useToastExample} title="components/save-button.tsx" language="tsx" />

        <h2 id="use-media-query">useMediaQuery</h2>
        <p>
          基于 <code>useSyncExternalStore</code> 订阅任意 CSS 媒体查询。该 Hook 在服务端渲染与首次水合时返回 <code>false</code>，
          随后更新为真实匹配结果，避免水合不一致；只有结果变化时才会触发重新渲染。
        </p>
        <CodeBlock title="函数签名" language="ts" code={`function useMediaQuery(query: string): boolean;`} />
        <ReturnTable hook="useMediaQuery" />
        <CodeBlock code={useMediaQueryExample} title="components/responsive-nav.tsx" language="tsx" />

        <h2 id="use-copy-to-clipboard">useCopyToClipboard</h2>
        <p>
          使用异步 Clipboard API 复制文本，并在不可用时回退到 <code>document.execCommand(&quot;copy&quot;)</code>。
          Hook 会维护短暂的 <code>copied</code> 标记、暴露最近一次错误，并在组件卸载时清理计时器。
        </p>
        <CodeBlock
          title="函数签名"
          language="ts"
          code={`function useCopyToClipboard(options?: {
  timeout?: number;              // 默认 2000ms
  onCopy?: (text: string) => void;
  onError?: (error: Error) => void;
}): {
  copied: boolean;
  error: Error | null;
  copy: (text: string) => Promise<boolean>;
  reset: () => void;
};`}
        />
        <ReturnTable hook="useCopyToClipboard" />
        <CodeBlock code={useCopyExample} title="components/copy-install.tsx" language="tsx" />

        <h2 id="use-controllable-state">useControllableState</h2>
        <p>
          与 YLUI 组件内部使用的状态原语相同。传入 <code>prop</code> 即为受控模式，省略时使用由 <code>defaultProp</code>{" "}
          初始化的内部状态。更新函数始终接收最新值，且 <code>onChange</code> 只在值真正变化时触发。
        </p>
        <CodeBlock
          title="函数签名"
          language="ts"
          code={`function useControllableState<T>(options: {
  prop?: T;
  defaultProp: T;
  onChange?: (value: T) => void;
}): [T, (next: T | ((previous: T) => T)) => void];`}
        />
        <ReturnTable hook="useControllableState" />
        <CodeBlock code={useControllableExample} title="components/counter.tsx" language="tsx" />

        <h2>Provider 使用说明</h2>
        <ul>
          <li><code>useTheme</code> 需要外层存在 <code>ThemeProvider</code>。</li>
          <li><code>useToast</code> 需要外层存在 <code>ToastProvider</code>。</li>
          <li><code>useMediaQuery</code>、<code>useCopyToClipboard</code> 与 <code>useControllableState</code> 可在任意客户端组件中使用，无需 Provider。</li>
        </ul>
      </div>
    </DocArticle>
  );
}
