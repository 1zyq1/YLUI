"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Check, Code2, Copy, Eye, Monitor, Moon, Sun } from "lucide-react";
import { Button, PortalContainerProvider, cn, useCopyToClipboard } from "ylui";

import { getDictionary } from "@/lib/i18n/config";
import { useDocsLocale } from "@/lib/i18n/use-docs-locale";
import { CodeBlock } from "./code-block";

type PreviewTheme = "light" | "dark" | "system";
type ViewMode = "preview" | "code";

const previewThemes: { value: PreviewTheme; icon: typeof Sun }[] = [
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
  { value: "system", icon: Monitor },
];

function previewThemeLabel(theme: PreviewTheme, t: ReturnType<typeof getDictionary>): string {
  if (theme === "light") return t.common.lightPreview;
  if (theme === "dark") return t.common.darkPreview;
  return t.common.systemPreview;
}

export interface ComponentPreviewProps {
  /** Complete, copyable source code for the example. */
  code: string;
  /** Live demo rendered inside the scoped preview stage. */
  children: ReactNode;
  /** Minimum stage height in pixels. Defaults to `320`. */
  minHeight?: number;
  /** Vertical alignment of the demo. Use `start` for menus that open downward. */
  align?: "center" | "start";
  className?: string;
}

/**
 * Live component preview with Preview / Code tabs, a copy action and its own
 * Light / Dark / System toggle. Overlays portal into the stage so dialogs,
 * menus and toasts stay inside the preview and inherit its theme.
 */
export function ComponentPreview({
  code,
  children,
  minHeight = 320,
  align = "center",
  className,
}: ComponentPreviewProps) {
  const id = useId();
  const t = getDictionary(useDocsLocale());
  const tabListRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<ViewMode>("preview");
  const [previewTheme, setPreviewTheme] = useState<PreviewTheme>("light");
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const { copied, copy } = useCopyToClipboard({ timeout: 1800 });
  const normalizedCode = code.replace(/^\n+/, "").replace(/\s+$/, "");

  const previewTabId = `${id}-preview-tab`;
  const codeTabId = `${id}-code-tab`;
  const previewPanelId = `${id}-preview-panel`;
  const codePanelId = `${id}-code-panel`;

  const handleTabListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next: ViewMode = view === "preview" ? "code" : "preview";
    setView(next);
    tabListRef.current
      ?.querySelector<HTMLButtonElement>(`[data-view="${next}"]`)
      ?.focus();
  };

  const tabClass = (active: boolean) =>
    cn(
      "inline-flex h-6 items-center gap-1.5 rounded-[4px] px-2.5 text-[12px] font-medium outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--yl-ring)]",
      active
        ? "bg-background text-foreground shadow-[var(--yl-shadow-xs)]"
        : "text-muted-foreground hover:text-foreground",
    );

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[12px] border border-border bg-background shadow-[var(--yl-shadow-xs)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border bg-surface px-3 py-2">
        <div
          ref={tabListRef}
          role="tablist"
          aria-label={t.common.previewMode}
          onKeyDown={handleTabListKeyDown}
          className="inline-flex items-center gap-0.5 rounded-[6px] border border-border bg-muted p-0.5"
        >
          <button
            type="button"
            role="tab"
            id={previewTabId}
            data-view="preview"
            aria-selected={view === "preview"}
            aria-controls={previewPanelId}
            tabIndex={view === "preview" ? 0 : -1}
            onClick={() => setView("preview")}
            className={tabClass(view === "preview")}
          >
            <Eye className="size-3.5" aria-hidden="true" />
            {t.common.preview}
          </button>
          <button
            type="button"
            role="tab"
            id={codeTabId}
            data-view="code"
            aria-selected={view === "code"}
            aria-controls={codePanelId}
            tabIndex={view === "code" ? 0 : -1}
            onClick={() => setView("code")}
            className={tabClass(view === "code")}
          >
            <Code2 className="size-3.5" aria-hidden="true" />
            {t.common.code}
          </button>
        </div>

        <div className="flex items-center gap-2">
          {view === "preview" ? (
            <div className="docs-segment" role="group" aria-label={t.common.previewTheme}>
              {previewThemes.map((option) => {
                const Icon = option.icon;
                const label = previewThemeLabel(option.value, t);
                return (
                  <button
                    key={option.value}
                    type="button"
                    className="docs-segment-button"
                    aria-label={label}
                    aria-pressed={previewTheme === option.value}
                    title={label}
                    onClick={() => setPreviewTheme(option.value)}
                  >
                    <Icon aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          ) : null}
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={copied ? t.common.copied : t.common.copyCode}
            title={copied ? t.common.copied : t.common.copyCode}
            onClick={() => void copy(normalizedCode)}
          >
            {copied ? (
              <Check className="size-3.5 text-[var(--yl-success)]" aria-hidden="true" />
            ) : (
              <Copy className="size-3.5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      <div
        id={previewPanelId}
        role="tabpanel"
        aria-labelledby={previewTabId}
        hidden={view !== "preview"}
      >
        <div
          ref={setHost}
          data-theme={previewTheme}
          className="docs-preview-stage"
          style={{
            minHeight,
            alignItems: align === "start" ? "flex-start" : "center",
          }}
        >
          {host ? (
            <PortalContainerProvider container={host}>
              <div className="docs-preview-content">{children}</div>
            </PortalContainerProvider>
          ) : (
            <div className="docs-preview-content">{children}</div>
          )}
        </div>
      </div>

      <div
        id={codePanelId}
        role="tabpanel"
        aria-labelledby={codeTabId}
        hidden={view !== "code"}
      >
        <CodeBlock code={normalizedCode} showHeader={false} className="rounded-none border-0 shadow-none" />
      </div>
    </div>
  );
}
