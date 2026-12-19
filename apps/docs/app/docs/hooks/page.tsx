import type { Metadata } from "next";

import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";
import { HooksPlayground } from "@/components/hooks-playground";

export const metadata: Metadata = {
  title: "Hooks",
  description:
    "YLUI hooks: useTheme, useToast, useMediaQuery, useCopyToClipboard and useControllableState.",
};

const useThemeExample = `
"use client";

import { useTheme } from "ylui";

export function ThemeStatus() {
  const { theme, resolvedTheme, systemTheme, setTheme, toggleTheme } = useTheme();

  return (
    <div>
      <p>Preference: {theme}</p>
      <p>Resolved: {resolvedTheme}</p>
      <p>System: {systemTheme}</p>
      <button onClick={toggleTheme}>Toggle</button>
      <button onClick={() => setTheme("system")}>Follow system</button>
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
          title: "Changes saved",
          description: "Your profile is up to date.",
          variant: "success",
          action: { label: "Undo", onClick: () => console.log("Undo") },
        });
        console.log("Toast id:", id);
        // dismiss(id) closes one toast; dismiss() closes all.
      }}
    >
      Save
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
      {isDesktop ? "Full navigation" : "Compact menu"}
      {prefersReducedMotion ? <span className="sr-only">Reduced motion</span> : null}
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
    onCopy: (text) => console.log("Copied", text),
    onError: (err) => console.error(err),
  });

  return (
    <div>
      <button onClick={() => void copy("npm install ylui")}>
        {copied ? "Copied!" : "Copy"}
      </button>
      {error ? <button onClick={reset}>Retry</button> : null}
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
      Count: {count}
    </button>
  );
}
`;

const returnRows: Record<string, [string, string][]> = {
  useTheme: [
    ["theme", '"light" | "dark" | "system" — the stored preference.'],
    ["resolvedTheme", '"light" | "dark" — the appearance after applying system.'],
    ["systemTheme", '"light" | "dark" — the current operating-system appearance.'],
    ["setTheme(theme)", "Set and persist a theme preference."],
    ["toggleTheme()", "Switch to the opposite of the current resolved theme."],
  ],
  useToast: [
    ["toast(options)", "Enqueue a toast and return its generated id."],
    ["dismiss(id?)", "Close one toast by id, or every active toast when called without an argument."],
  ],
  useMediaQuery: [
    ["boolean", "Whether the query currently matches. Returns false during SSR and the first hydration pass."],
  ],
  useCopyToClipboard: [
    ["copied", "true briefly after a successful copy (controlled by timeout)."],
    ["error", "The latest Error, or null."],
    ["copy(text)", "Copy text and resolve to true on success, false on failure."],
    ["reset()", "Clear copied and error immediately and cancel the timeout."],
  ],
  useControllableState: [
    ["value", "The controlled prop when defined, otherwise internal state."],
    ["setValue(next)", "Accepts a value or an updater (previous) => next. Skips no-op updates and calls onChange."],
  ],
};

function ReturnTable({ hook }: { hook: string }) {
  return (
    <div className="not-prose my-5 overflow-x-auto rounded-[10px] border border-border">
      <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
        <thead>
          <tr className="border-b border-border bg-surface">
            <th scope="col" className="w-[28%] px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase">
              Returns
            </th>
            <th scope="col" className="px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase">
              Description
            </th>
          </tr>
        </thead>
        <tbody>
          {returnRows[hook]?.map(([name, description]) => (
            <tr key={name} className="border-b border-border last:border-b-0">
              <td className="px-4 py-3 align-top">
                <code className="font-mono text-[12px] font-medium text-foreground">{name}</code>
              </td>
              <td className="px-4 py-3 align-top text-[13px] leading-5 text-muted-foreground">
                {description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function HooksPage() {
  return (
    <DocArticle width="5xl">
      <DocHeader
        eyebrow="Hooks"
        title="Hooks"
        description="YLUI exports five focused hooks that power its providers and components — and are equally useful in your own application code. Try them below; everything is live."
      />

      <div className="mt-8">
        <HooksPlayground />
      </div>

      <div className="docs-prose mt-10">
        <h2 id="use-theme">useTheme</h2>
        <p>
          Access the nearest <code>ThemeProvider</code>. Use it to read the stored preference, the
          resolved appearance and the system setting, or to switch themes from any Client
          Component. Throws a helpful error when called outside a provider.
        </p>
        <CodeBlock
          title="Signature"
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
          Enqueue and dismiss toasts from the nearest <code>ToastProvider</code>. Timers pause on
          hover and focus, toasts stack up to <code>maxToasts</code>, and an optional action can
          accompany the message. Each toast is announced politely without moving focus.
        </p>
        <CodeBlock
          title="Signature"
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
          Subscribe to any CSS media query with <code>useSyncExternalStore</code>. The hook returns{" "}
          <code>false</code> during server rendering and the first hydration pass, then updates to
          the real match — avoiding hydration mismatches. It re-renders only when the query result
          changes.
        </p>
        <CodeBlock
          title="Signature"
          language="ts"
          code={`function useMediaQuery(query: string): boolean;`}
        />
        <ReturnTable hook="useMediaQuery" />
        <CodeBlock code={useMediaQueryExample} title="components/responsive-nav.tsx" language="tsx" />

        <h2 id="use-copy-to-clipboard">useCopyToClipboard</h2>
        <p>
          Copy text using the async Clipboard API with a fallback to{" "}
          <code>document.execCommand(&quot;copy&quot;)</code>. The hook tracks a temporary{" "}
          <code>copied</code> flag, exposes the latest error and cleans up timers on unmount.
        </p>
        <CodeBlock
          title="Signature"
          language="ts"
          code={`function useCopyToClipboard(options?: {
  timeout?: number;              // default 2000ms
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
          The same state primitive used inside YLUI components. Pass <code>prop</code> to make a
          component controlled, or omit it to use internal state initialized from{" "}
          <code>defaultProp</code>. Updater functions always receive the latest value, and{" "}
          <code>onChange</code> fires only when the value actually changes.
        </p>
        <CodeBlock
          title="Signature"
          language="ts"
          code={`function useControllableState<T>(options: {
  prop?: T;
  defaultProp: T;
  onChange?: (value: T) => void;
}): [T, (next: T | ((previous: T) => T)) => void];`}
        />
        <ReturnTable hook="useControllableState" />
        <CodeBlock code={useControllableExample} title="components/counter.tsx" language="tsx" />

        <h2>Provider checklist</h2>
        <ul>
          <li>
            <code>useTheme</code> needs <code>ThemeProvider</code>.
          </li>
          <li>
            <code>useToast</code> needs <code>ToastProvider</code>.
          </li>
          <li>
            <code>useMediaQuery</code>, <code>useCopyToClipboard</code> and{" "}
            <code>useControllableState</code> work anywhere in Client Components without a
            provider.
          </li>
        </ul>
      </div>
    </DocArticle>
  );
}
