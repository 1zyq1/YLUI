/**
 * YLUI design tokens — source of truth.
 *
 * The CSS custom properties shipped in `tokens.css` are generated from these
 * objects so that TypeScript consumers and the stylesheet can never drift.
 */

export const lightColors = {
  background: "#ffffff",
  surface: "#fafafa",
  foreground: "#171717",
  muted: "#f3f4f6",
  mutedForeground: "#737373",
  secondary: "#737373",
  border: "#e5e7eb",
  borderStrong: "#d4d4d8",
  primary: "#635bff",
  primaryHover: "color-mix(in srgb, var(--yl-primary) 88%, black)",
  primaryActive: "color-mix(in srgb, var(--yl-primary) 80%, black)",
  primaryForeground: "#ffffff",
  destructive: "#dc2626",
  destructiveHover: "color-mix(in srgb, var(--yl-destructive) 88%, black)",
  destructiveForeground: "#ffffff",
  success: "#16a34a",
  warning: "#d97706",
  info: "#2563eb",
  overlay: "rgb(23 23 23 / 0.42)",
  shadowColor: "rgb(23 23 23 / 0.08)",
} as const;

export const darkColors = {
  background: "#111113",
  surface: "#18181b",
  foreground: "#fafafa",
  muted: "#27272a",
  mutedForeground: "#a1a1aa",
  secondary: "#a1a1aa",
  border: "#303036",
  borderStrong: "#3f3f46",
  primary: "#8b83ff",
  primaryHover: "color-mix(in srgb, var(--yl-primary) 88%, white)",
  primaryActive: "color-mix(in srgb, var(--yl-primary) 80%, white)",
  primaryForeground: "#0e0d1a",
  destructive: "#f87171",
  destructiveHover: "color-mix(in srgb, var(--yl-destructive) 88%, white)",
  destructiveForeground: "#1c0a0a",
  success: "#4ade80",
  warning: "#fbbf24",
  info: "#60a5fa",
  overlay: "rgb(0 0 0 / 0.64)",
  shadowColor: "rgb(0 0 0 / 0.32)",
} as const;

/**
 * Tints derived from the active semantic colors. Because they use `color-mix`
 * they automatically follow any custom `--yl-primary` (or status color).
 */
export const derivedColors = {
  primarySoft: "color-mix(in srgb, var(--yl-primary) 11%, transparent)",
  primarySubtle: "color-mix(in srgb, var(--yl-primary) 6%, transparent)",
  primaryBorder: "color-mix(in srgb, var(--yl-primary) 28%, var(--yl-border))",
  ring: "color-mix(in srgb, var(--yl-primary) 50%, transparent)",
  destructiveSoft: "color-mix(in srgb, var(--yl-destructive) 11%, transparent)",
  destructiveSubtle: "color-mix(in srgb, var(--yl-destructive) 6%, transparent)",
  destructiveBorder: "color-mix(in srgb, var(--yl-destructive) 28%, var(--yl-border))",
  successSoft: "color-mix(in srgb, var(--yl-success) 12%, transparent)",
  warningSoft: "color-mix(in srgb, var(--yl-warning) 14%, transparent)",
  infoSoft: "color-mix(in srgb, var(--yl-info) 12%, transparent)",
} as const;

export const radius = {
  unit: "4px",
  sm: "calc(var(--yl-radius-unit) * 1)",
  md: "calc(var(--yl-radius-unit) * 1.5)",
  lg: "calc(var(--yl-radius-unit) * 2.5)",
  xl: "calc(var(--yl-radius-unit) * 3)",
  full: "9999px",
} as const;

/** Base spacing unit is 4px. */
export const spacing = {
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  7: "28px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px",
} as const;

export const typography = {
  fontSans:
    '"Geist", "Geist Sans", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontMono:
    '"Geist Mono", ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
  weights: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  scale: {
    xs: { size: "0.75rem", lineHeight: "1rem", tracking: "0.01em" },
    sm: { size: "0.8125rem", lineHeight: "1.25rem", tracking: "0.005em" },
    md: { size: "0.875rem", lineHeight: "1.25rem", tracking: "0" },
    lg: { size: "1rem", lineHeight: "1.5rem", tracking: "0" },
    xl: { size: "1.25rem", lineHeight: "1.75rem", tracking: "-0.01em" },
    "2xl": { size: "1.5rem", lineHeight: "2rem", tracking: "-0.02em" },
    "3xl": { size: "1.875rem", lineHeight: "2.25rem", tracking: "-0.025em" },
    "4xl": { size: "2.25rem", lineHeight: "2.5rem", tracking: "-0.03em" },
  },
} as const;

export const controls = {
  sm: "32px",
  md: "36px",
  lg: "40px",
} as const;

export const shadows = {
  xs: "0 1px 2px 0 rgb(0 0 0 / 0.04)",
  sm: "0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)",
  md: "0 8px 24px -8px rgb(0 0 0 / 0.12), 0 2px 6px -2px rgb(0 0 0 / 0.06)",
  lg: "0 16px 48px -12px rgb(0 0 0 / 0.18), 0 4px 12px -4px rgb(0 0 0 / 0.08)",
} as const;

export const motion = {
  durationFast: "120ms",
  durationNormal: "160ms",
  durationSlow: "240ms",
  easeStandard: "cubic-bezier(0.2, 0, 0, 1)",
  easeOut: "cubic-bezier(0.16, 1, 0.3, 1)",
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
} as const;

export const zIndex = {
  dropdown: "1000",
  overlay: "1100",
  modal: "1200",
  popover: "1300",
  tooltip: "1400",
  toast: "1500",
} as const;

/** Convert a camelCase token key to its kebab-case CSS custom property suffix. */
export function toKebabCase(value: string): string {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([a-zA-Z])([0-9]+)/g, "$1-$2")
    .toLowerCase();
}

/** Convert a token key such as `primaryForeground` to `--yl-primary-foreground`. */
export function cssVarName(key: string): `--yl-${string}` {
  return `--yl-${toKebabCase(key)}`;
}

export type ThemeName = "light" | "dark";
export type ColorToken = keyof typeof lightColors | keyof typeof derivedColors;

export const colors = {
  light: { ...lightColors, ...derivedColors },
  dark: { ...darkColors, ...derivedColors },
} as const;

const colorScaleEntries = Object.entries(typography.scale).flatMap(([name, value]) => [
  [`text-${name}-size`, value.size],
  [`text-${name}-leading`, value.lineHeight],
  [`text-${name}-tracking`, value.tracking],
]);

/** Non-color tokens shared by every theme. Keys are CSS custom property suffixes. */
export const baseVariables: Record<string, string> = {
  "font-sans": typography.fontSans,
  "font-mono": typography.fontMono,
  "font-weight-regular": typography.weights.regular,
  "font-weight-medium": typography.weights.medium,
  "font-weight-semibold": typography.weights.semibold,
  "font-weight-bold": typography.weights.bold,
  ...Object.fromEntries(colorScaleEntries),
  ...Object.fromEntries(Object.entries(radius).map(([key, value]) => [`radius-${key}`, value])),
  ...Object.fromEntries(Object.entries(spacing).map(([key, value]) => [`space-${key}`, value])),
  ...Object.fromEntries(Object.entries(controls).map(([key, value]) => [`control-${key}`, value])),
  ...Object.fromEntries(Object.entries(shadows).map(([key, value]) => [`shadow-${key}`, value])),
  ...Object.fromEntries(Object.entries(motion).map(([key, value]) => [toKebabCase(key), value])),
  ...Object.fromEntries(Object.entries(zIndex).map(([key, value]) => [`z-${key}`, value])),
  "opacity-disabled": "0.5",
  "border-width": "1px",
};

/** Color tokens for a theme, keyed by CSS custom property suffix. */
export function getThemeVariables(theme: ThemeName): Record<string, string> {
  return Object.fromEntries(
    Object.entries(colors[theme]).map(([key, value]) => [toKebabCase(key), value]),
  );
}

export const tokens = {
  colors,
  lightColors,
  darkColors,
  derivedColors,
  radius,
  spacing,
  typography,
  controls,
  shadows,
  motion,
  zIndex,
} as const;
