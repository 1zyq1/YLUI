import { render, type RenderOptions, type RenderResult } from "@testing-library/react";
import { act, type ReactElement, type ReactNode } from "react";

import { ToastProvider } from "../components/toast/toast.js";
import { ThemeProvider } from "../providers/theme-provider.js";
import { TooltipProvider } from "../components/tooltip/tooltip.js";

export interface ProviderOptions {
  theme?: "light" | "dark" | "system";
}

export function TestProviders({
  children,
  theme = "light",
}: {
  children: ReactNode;
  theme?: "light" | "dark" | "system";
}) {
  return (
    <ThemeProvider defaultTheme={theme} enableSystem>
      <TooltipProvider delayDuration={0} skipDelayDuration={0}>
        <ToastProvider>{children}</ToastProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
}

export function renderWithProviders(
  ui: ReactElement,
  options: ProviderOptions & Omit<RenderOptions, "wrapper"> = {},
): RenderResult {
  const { theme, ...renderOptions } = options;
  return render(ui, {
    wrapper: ({ children }) => <TestProviders theme={theme}>{children}</TestProviders>,
    ...renderOptions,
  });
}

export interface MatchMediaController {
  setDark: (dark: boolean) => void;
  restore: () => void;
}

/** Replace `window.matchMedia` with a controllable implementation. */
export function installMatchMedia(initialDark = false): MatchMediaController {
  const original = window.matchMedia;
  let dark = initialDark;
  const listeners = new Set<(event: MediaQueryListEvent) => void>();

  const mql = {
    get matches() {
      return dark;
    },
    media: "(prefers-color-scheme: dark)",
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
      listeners.add(listener);
    },
    removeEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
      listeners.delete(listener);
    },
    dispatchEvent: () => true,
  } as unknown as MediaQueryList;

  window.matchMedia = ((query: string) => {
    if (query === "(prefers-color-scheme: dark)") return mql;
    return original(query);
  }) as typeof window.matchMedia;

  return {
    setDark(nextDark: boolean) {
      dark = nextDark;
      act(() => {
        for (const listener of listeners) {
          listener({ matches: dark, media: mql.media } as MediaQueryListEvent);
        }
      });
    },
    restore() {
      window.matchMedia = original;
    },
  };
}
