"use client";

import type { ReactNode } from "react";
import { Check, Copy, Terminal } from "lucide-react";

import { cn, useCopyToClipboard } from "ylui";

import { getDictionary } from "@/lib/i18n/config";
import { useDocsLocale } from "@/lib/i18n/use-docs-locale";

function normalizeCode(code: string): string {
  return code.replace(/^\n+/, "").replace(/\s+$/, "");
}

export interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
  /** Use light-on-dark colors for code blocks. */
  onDark?: boolean;
}

export function CopyButton({ text, label = "Copy", className, onDark = false }: CopyButtonProps) {
  const t = getDictionary(useDocsLocale());
  const { copied, copy } = useCopyToClipboard({ timeout: 1800 });
  const displayLabel = copied ? t.common.copied : label;
  return (
    <button
      type="button"
      onClick={() => void copy(text)}
      aria-label={displayLabel}
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-[4px] px-2 text-[12px] font-medium transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2",
        onDark
          ? "text-zinc-400 hover:bg-white/8 hover:text-zinc-100 focus-visible:outline-white/50"
          : "text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-[var(--yl-ring)]",
        className,
      )}
    >
      {copied ? (
        <Check className="size-3.5 text-emerald-500" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5" aria-hidden="true" />
      )}
      <span>{displayLabel}</span>
    </button>
  );
}

export interface CodeBlockProps {
  code: string;
  /** Optional filename or label shown in the top bar. */
  title?: string;
  language?: string;
  className?: string;
  /** Show a preview-like header bar with copy button. Defaults to `true`. */
  showHeader?: boolean;
  /** Extra content rendered on the right of the header. */
  actions?: ReactNode;
}

/** Dark, copyable code panel used across guides and component docs. */
export function CodeBlock({
  code,
  title,
  language = "tsx",
  className,
  showHeader = true,
  actions,
}: CodeBlockProps) {
  const t = getDictionary(useDocsLocale());
  const value = normalizeCode(code);
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[10px] border border-border bg-[#0f0f11] shadow-[var(--yl-shadow-xs)]",
        className,
      )}
    >
      {showHeader ? (
        <div className="flex h-10 items-center justify-between gap-3 border-b border-white/8 px-3 pl-4">
          <div className="flex min-w-0 items-center gap-2 text-[12px] font-medium text-zinc-400">
            <Terminal className="size-3.5 shrink-0 text-zinc-500" aria-hidden="true" />
            <span className="truncate font-mono">{title ?? language}</span>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {actions}
            <CopyButton text={value} label={t.common.copyCode} onDark />
          </div>
        </div>
      ) : null}
      <pre className="docs-code" tabIndex={0}>
        <code>{value}</code>
      </pre>
    </div>
  );
}

export interface CommandSnippetProps {
  command: string;
  className?: string;
}

/** Compact install command with a copy action, used on landing and install pages. */
export function CommandSnippet({ command, className }: CommandSnippetProps) {
  const t = getDictionary(useDocsLocale());
  return (
    <div
      className={cn(
        "inline-flex h-9 max-w-full items-center gap-2 rounded-[6px] border border-border bg-surface pl-3 pr-1 font-mono text-[13px] text-foreground shadow-[var(--yl-shadow-xs)]",
        className,
      )}
    >
      <span className="select-none text-muted-foreground">$</span>
      <span className="truncate">{command}</span>
      <CopyButton text={command} label={t.common.copyInstall} className="ml-1 h-7 px-2" />
    </div>
  );
}
