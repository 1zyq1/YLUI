"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { useIsomorphicLayoutEffect } from "../hooks/use-isomorphic-layout-effect.js";
import type { ResolvedTheme, Theme } from "../utils/theme.js";

export type { ResolvedTheme, Theme };

export const DEFAULT_THEME_STORAGE_KEY = "ylui-theme";

const THEME_CHANGE_EVENT = "ylui:theme-change";
const SYSTEM_MEDIA_QUERY = "(prefers-color-scheme: dark)";
const VALID_THEMES: ReadonlySet<string> = new Set<Theme>(["light", "dark", "system"]);

/** In-memory fallback used when localStorage is unavailable or blocked. */
const memoryStore = new Map<string, string>();
const memoryPreferred = new Set<string>();

function isTheme(value: unknown): value is Theme {
  return typeof value === "string" && VALID_THEMES.has(value);
}

function normalizeTheme(theme: Theme, enableSystem: boolean): Theme {
  return !enableSystem && theme === "system" ? "light" : theme;
}

function readStoredTheme(storageKey: string): string | null {
  try {
    if (!memoryPreferred.has(storageKey) && typeof window !== "undefined") {
      const stored = window.localStorage.getItem(storageKey);
      if (stored !== null) return stored;
    }
  } catch {
    memoryPreferred.add(storageKey);
  }
  return memoryStore.get(storageKey) ?? null;
}

function subscribeToSystemTheme(onStoreChange: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return () => {};
  const mediaQueryList = window.matchMedia(SYSTEM_MEDIA_QUERY);
  mediaQueryList.addEventListener("change", onStoreChange);
  return () => mediaQueryList.removeEventListener("change", onStoreChange);
}

function getSystemThemeSnapshot(): ResolvedTheme {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return "light";
  return window.matchMedia(SYSTEM_MEDIA_QUERY).matches ? "dark" : "light";
}

function getServerThemeSnapshot(): ResolvedTheme {
  return "light";
}

export interface ThemeContextValue {
  /** The active preference: `light`, `dark` or `system`. */
  theme: Theme;
  /** The resolved appearance after applying the system preference. */
  resolvedTheme: ResolvedTheme;
  /** The current operating-system appearance. */
  systemTheme: ResolvedTheme;
  /** Set and persist a theme preference. */
  setTheme: (theme: Theme) => void;
  /** Switch to the opposite of the currently resolved appearance. */
  toggleTheme: () => void;
}

export interface ThemeProviderProps {
  children: ReactNode;
  /** Theme used when nothing is stored yet. Defaults to `system`. */
  defaultTheme?: Theme;
  /** localStorage key used to persist the preference. */
  storageKey?: string;
  /** Allow the `system` preference. When `false`, `system` resolves to `light`. */
  enableSystem?: boolean;
  /** Temporarily disable CSS transitions while switching themes. Defaults to `true`. */
  disableTransitionOnChange?: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function applyDocumentTheme(
  theme: Theme,
  resolvedTheme: ResolvedTheme,
  disableTransitions: boolean,
): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const previousTheme = root.getAttribute("data-theme");
  const shouldDisableTransitions =
    disableTransitions && previousTheme !== null && previousTheme !== theme;

  let styleElement: HTMLStyleElement | null = null;
  if (shouldDisableTransitions) {
    styleElement = document.createElement("style");
    styleElement.setAttribute("data-yl-theme-transition", "");
    styleElement.textContent = "*,*::before,*::after{transition:none!important}";
    document.head.appendChild(styleElement);
  }

  root.setAttribute("data-theme", theme);
  root.setAttribute("data-theme-resolved", resolvedTheme);
  root.style.colorScheme = resolvedTheme;

  if (styleElement) {
    // Force a style flush so the transition suppression applies to this change.
    void window.getComputedStyle(document.body).opacity;
    styleElement.remove();
  }
}

/**
 * Provides theme state to YLUI components and syncs `data-theme` on the
 * document root. Persists the preference in localStorage, listens to system
 * color-scheme changes and syncs across browser tabs.
 */
export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = DEFAULT_THEME_STORAGE_KEY,
  enableSystem = true,
  disableTransitionOnChange = true,
}: ThemeProviderProps) {
  const fallbackTheme = normalizeTheme(defaultTheme, enableSystem);

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined") return () => {};
      const handleStorage = (event: StorageEvent) => {
        if (event.key === null || event.key === storageKey) onStoreChange();
      };
      window.addEventListener("storage", handleStorage);
      window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
      return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
      };
    },
    [storageKey],
  );

  const getSnapshot = useCallback((): Theme => {
    const stored = readStoredTheme(storageKey);
    if (isTheme(stored)) return normalizeTheme(stored, enableSystem);
    return fallbackTheme;
  }, [enableSystem, fallbackTheme, storageKey]);

  const getServerSnapshot = useCallback((): Theme => fallbackTheme, [fallbackTheme]);

  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const systemTheme = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemThemeSnapshot,
    getServerThemeSnapshot,
  );
  const resolvedTheme: ResolvedTheme = theme === "system" ? systemTheme : theme;

  const setTheme = useCallback(
    (nextTheme: Theme) => {
      const normalized = normalizeTheme(nextTheme, enableSystem);
      const nextResolved: ResolvedTheme =
        normalized === "system" ? getSystemThemeSnapshot() : normalized;
      applyDocumentTheme(normalized, nextResolved, disableTransitionOnChange);
      if (typeof window !== "undefined") {
        memoryStore.set(storageKey, normalized);
        try {
          window.localStorage.setItem(storageKey, normalized);
          memoryPreferred.delete(storageKey);
        } catch {
          memoryPreferred.add(storageKey);
        }
        window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
      }
    },
    [disableTransitionOnChange, enableSystem, storageKey],
  );

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  useIsomorphicLayoutEffect(() => {
    applyDocumentTheme(theme, resolvedTheme, disableTransitionOnChange);
  }, [disableTransitionOnChange, resolvedTheme, theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, resolvedTheme, systemTheme, setTheme, toggleTheme }),
    [resolvedTheme, setTheme, systemTheme, theme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Access the nearest YLUI ThemeProvider. */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a <ThemeProvider>.");
  }
  return context;
}

export interface ThemeScriptProps {
  storageKey?: string;
  defaultTheme?: Theme;
  enableSystem?: boolean;
  nonce?: string;
}

function serializeForScript(value: string): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/**
 * Returns the inline script that applies the stored theme before first paint,
 * preventing a flash of the wrong theme during SSR and hydration.
 */
export function getThemeScript({
  storageKey = DEFAULT_THEME_STORAGE_KEY,
  defaultTheme = "system",
  enableSystem = true,
}: Omit<ThemeScriptProps, "nonce"> = {}): string {
  const fallback = !enableSystem && defaultTheme === "system" ? "light" : defaultTheme;
  return `(function(){try{var k=${serializeForScript(storageKey)},s=null;try{s=window.localStorage.getItem(k)}catch(e){}var v=${serializeForScript("light")},t=(s==="light"||s==="dark"||s==="system")?s:${serializeForScript(fallback)};if(!${enableSystem}&&t==="system"){t="light"}var d=t==="system"?(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):t;var r=document.documentElement;r.setAttribute("data-theme",t);r.setAttribute("data-theme-resolved",d);r.style.colorScheme=d}catch(e){document.documentElement.setAttribute("data-theme",${serializeForScript(fallback)})}})();`;
}

/**
 * Server-safe inline script to place in `<head>` before your stylesheets.
 * Works with the App Router, Pages Router and any SSR framework.
 */
export function ThemeScript({
  storageKey,
  defaultTheme,
  enableSystem,
  nonce,
}: ThemeScriptProps) {
  return (
    <script
      nonce={nonce}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: getThemeScript({ storageKey, defaultTheme, enableSystem }),
      }}
    />
  );
}
