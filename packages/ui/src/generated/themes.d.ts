// Generated from packages/themes/src — do not edit directly.
interface AccentColors {
    primary: string;
    primaryForeground: string;
}
interface AccentPreset {
    label: string;
    light: AccentColors;
    dark: AccentColors;
}
/**
 * Accent presets tuned for WCAG AA text contrast in both color modes.
 * Violet is the YLUI default.
 */
declare const accentPresets: {
    readonly violet: {
        readonly label: "Violet";
        readonly light: {
            readonly primary: "#635bff";
            readonly primaryForeground: "#ffffff";
        };
        readonly dark: {
            readonly primary: "#8b83ff";
            readonly primaryForeground: "#0e0d1a";
        };
    };
    readonly blue: {
        readonly label: "Blue";
        readonly light: {
            readonly primary: "#2563eb";
            readonly primaryForeground: "#ffffff";
        };
        readonly dark: {
            readonly primary: "#60a5fa";
            readonly primaryForeground: "#0b1220";
        };
    };
    readonly emerald: {
        readonly label: "Emerald";
        readonly light: {
            readonly primary: "#047857";
            readonly primaryForeground: "#ffffff";
        };
        readonly dark: {
            readonly primary: "#34d399";
            readonly primaryForeground: "#04271a";
        };
    };
    readonly amber: {
        readonly label: "Amber";
        readonly light: {
            readonly primary: "#b45309";
            readonly primaryForeground: "#ffffff";
        };
        readonly dark: {
            readonly primary: "#fbbf24";
            readonly primaryForeground: "#211500";
        };
    };
    readonly rose: {
        readonly label: "Rose";
        readonly light: {
            readonly primary: "#e11d48";
            readonly primaryForeground: "#ffffff";
        };
        readonly dark: {
            readonly primary: "#fb7185";
            readonly primaryForeground: "#2a0710";
        };
    };
    readonly neutral: {
        readonly label: "Neutral";
        readonly light: {
            readonly primary: "#171717";
            readonly primaryForeground: "#fafafa";
        };
        readonly dark: {
            readonly primary: "#fafafa";
            readonly primaryForeground: "#171717";
        };
    };
};
type AccentName = keyof typeof accentPresets;
declare const accentNames: AccentName[];

interface ThemeValuePair {
    light: string;
    dark: string;
}
type ThemeOverrideValue = string | ThemeValuePair;
interface RadiusOverrides {
    unit?: string;
    sm?: string;
    md?: string;
    lg?: string;
    xl?: string;
    full?: string;
}
interface CreateThemeOptions {
    /**
     * A built-in accent preset. Supplies `--yl-primary` and
     * `--yl-primary-foreground` for both light and dark modes.
     */
    accent?: AccentName;
    /**
     * Additional CSS variable overrides. Keys may be token names such as
     * `background` or `primary`, or full variable names such as `--yl-background`.
     * A plain string applies in both modes; `{ light, dark }` resolves through
     * the CSS `light-dark()` function so the value follows the active color scheme.
     */
    overrides?: Record<string, ThemeOverrideValue>;
    /** A number sets the radius unit (4 = 4px). */
    radius?: number | RadiusOverrides;
    fontSans?: string;
    fontMono?: string;
    /** CSS selector for the scope that receives the theme. Defaults to `:root`. */
    selector?: string;
}
/**
 * Generates a self-contained CSS block that customizes YLUI tokens.
 *
 * The default selector is `:root`; pass any selector (for example
 * `[data-yl-theme="ocean"]`) to scope the theme to a subtree. Scoped themes
 * work with nested `data-theme` containers because the color values use
 * `light-dark()` and automatically re-derive tints and hover states.
 *
 * @example
 * const css = createThemeCSS({
 *   accent: "blue",
 *   radius: 5,
 *   fontSans: '"Inter", system-ui, sans-serif',
 * });
 */
declare function createThemeCSS(options?: CreateThemeOptions): string;

type Theme = "light" | "dark" | "system";
type ResolvedTheme = "light" | "dark";

export { accentNames, accentPresets, createThemeCSS };
export type { AccentColors, AccentName, AccentPreset, CreateThemeOptions, RadiusOverrides, ResolvedTheme, Theme, ThemeOverrideValue, ThemeValuePair };
