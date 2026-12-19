import { componentMeta } from "./component-meta";

export interface SearchItem {
  title: string;
  description: string;
  href: string;
  group: "Guides" | "Foundations" | "Components" | "Hooks" | "More";
  keywords: string[];
}

const guides: SearchItem[] = [
  {
    title: "Introduction",
    description: "What YLUI is, its design principles and what is included.",
    href: "/docs",
    group: "Guides",
    keywords: ["overview", "about", "start"],
  },
  {
    title: "Installation",
    description: "Install ylui, load the stylesheet and configure your app.",
    href: "/docs/installation",
    group: "Guides",
    keywords: ["install", "npm", "pnpm", "setup"],
  },
  {
    title: "Quick Start",
    description: "Build your first interface with YLUI components.",
    href: "/docs/quick-start",
    group: "Guides",
    keywords: ["getting started", "example", "button"],
  },
];

const foundations: SearchItem[] = [
  {
    title: "Theming",
    description: "Light, dark and system themes with no flash on load.",
    href: "/docs/theming",
    group: "Foundations",
    keywords: ["theme", "dark mode", "system", "data-theme", "ThemeProvider"],
  },
  {
    title: "Colors",
    description: "Semantic color tokens and accent presets for both themes.",
    href: "/docs/colors",
    group: "Foundations",
    keywords: ["palette", "tokens", "primary", "css variables"],
  },
  {
    title: "Typography",
    description: "Geist Sans and Geist Mono type scale.",
    href: "/docs/typography",
    group: "Foundations",
    keywords: ["font", "text", "geist", "scale"],
  },
  {
    title: "Customization",
    description: "Tokens, CSS variables, class merging and composition.",
    href: "/docs/customization",
    group: "Foundations",
    keywords: ["customize", "stylesheet", "asChild", "portal", "cn"],
  },
  {
    title: "Accessibility",
    description: "Keyboard support, focus management, ARIA and contrast.",
    href: "/docs/accessibility",
    group: "Foundations",
    keywords: ["a11y", "keyboard", "screen reader", "focus", "aria"],
  },
];

const more: SearchItem[] = [
  {
    title: "Hooks",
    description: "useTheme, useToast, useMediaQuery, useCopyToClipboard and more.",
    href: "/docs/hooks",
    group: "Hooks",
    keywords: ["useTheme", "useToast", "useMediaQuery", "useCopyToClipboard", "useControllableState"],
  },
  {
    title: "Changelog",
    description: "Release notes and version history for YLUI.",
    href: "/docs/changelog",
    group: "More",
    keywords: ["releases", "versions", "updates"],
  },
];

const componentItems: SearchItem[] = componentMeta.map((item) => ({
  title: item.name,
  description: item.description,
  href: `/docs/components/${item.slug}`,
  group: "Components",
  keywords: [item.category, item.phase, ...item.keywords],
}));

export const searchItems: SearchItem[] = [
  ...guides,
  ...foundations,
  ...componentItems,
  ...more,
];

export const searchGroupOrder: SearchItem["group"][] = [
  "Guides",
  "Foundations",
  "Components",
  "Hooks",
  "More",
];
