export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export interface AccentColors {
  primary: string;
  primaryForeground: string;
}

export interface AccentPreset {
  label: string;
  light: AccentColors;
  dark: AccentColors;
}

/**
 * Accent presets tuned for WCAG AA text contrast in both color modes.
 * Violet is the YLUI default.
 */
export const accentPresets = {
  violet: {
    label: "Violet",
    light: { primary: "#635bff", primaryForeground: "#ffffff" },
    dark: { primary: "#8b83ff", primaryForeground: "#0e0d1a" },
  },
  blue: {
    label: "Blue",
    light: { primary: "#2563eb", primaryForeground: "#ffffff" },
    dark: { primary: "#60a5fa", primaryForeground: "#0b1220" },
  },
  emerald: {
    label: "Emerald",
    light: { primary: "#047857", primaryForeground: "#ffffff" },
    dark: { primary: "#34d399", primaryForeground: "#04271a" },
  },
  amber: {
    label: "Amber",
    light: { primary: "#b45309", primaryForeground: "#ffffff" },
    dark: { primary: "#fbbf24", primaryForeground: "#211500" },
  },
  rose: {
    label: "Rose",
    light: { primary: "#e11d48", primaryForeground: "#ffffff" },
    dark: { primary: "#fb7185", primaryForeground: "#2a0710" },
  },
  neutral: {
    label: "Neutral",
    light: { primary: "#171717", primaryForeground: "#fafafa" },
    dark: { primary: "#fafafa", primaryForeground: "#171717" },
  },
} as const satisfies Record<string, AccentPreset>;

export type AccentName = keyof typeof accentPresets;
export const accentNames = Object.keys(accentPresets) as AccentName[];
