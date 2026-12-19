import { componentMeta } from "./component-meta";
import { localizeHref, type Locale } from "./i18n/config";
import { getComponentDescriptionZh } from "./i18n/component-meta-zh";

export interface SearchItem {
  title: string;
  description: string;
  href: string;
  group: "Guides" | "Foundations" | "Components" | "Hooks" | "More";
  keywords: string[];
}

interface BaseSearchItem {
  id: string;
  href: string;
  group: SearchItem["group"];
  en: Omit<SearchItem, "href" | "group">;
  zh: Omit<SearchItem, "href" | "group">;
}

const guideAndFoundationItems: BaseSearchItem[] = [
  {
    id: "introduction",
    href: "/docs",
    group: "Guides",
    en: {
      title: "Introduction",
      description: "What YLUI is, its design principles and what is included.",
      keywords: ["overview", "about", "start"],
    },
    zh: {
      title: "介绍",
      description: "了解 YLUI 是什么、设计原则以及包含的内容。",
      keywords: ["概览", "关于", "开始", "introduction"],
    },
  },
  {
    id: "installation",
    href: "/docs/installation",
    group: "Guides",
    en: {
      title: "Installation",
      description: "Install ylui, load the stylesheet and configure your app.",
      keywords: ["install", "npm", "pnpm", "setup"],
    },
    zh: {
      title: "安装",
      description: "安装 ylui、引入样式表并配置你的应用。",
      keywords: ["安装", "npm", "pnpm", "配置", "installation"],
    },
  },
  {
    id: "quick-start",
    href: "/docs/quick-start",
    group: "Guides",
    en: {
      title: "Quick Start",
      description: "Build your first interface with YLUI components.",
      keywords: ["getting started", "example", "button"],
    },
    zh: {
      title: "快速开始",
      description: "使用 YLUI 组件构建你的第一个界面。",
      keywords: ["入门", "示例", "按钮", "quick start"],
    },
  },
  {
    id: "theming",
    href: "/docs/theming",
    group: "Foundations",
    en: {
      title: "Theming",
      description: "Light, dark and system themes with no flash on load.",
      keywords: ["theme", "dark mode", "system", "data-theme", "ThemeProvider"],
    },
    zh: {
      title: "主题",
      description: "浅色、深色与跟随系统主题，加载时无闪烁。",
      keywords: ["主题", "暗色模式", "深色", "系统", "data-theme", "ThemeProvider"],
    },
  },
  {
    id: "colors",
    href: "/docs/colors",
    group: "Foundations",
    en: {
      title: "Colors",
      description: "Semantic color tokens and accent presets for both themes.",
      keywords: ["palette", "tokens", "primary", "css variables"],
    },
    zh: {
      title: "颜色",
      description: "适用于两种主题的语义化颜色令牌与强调色预设。",
      keywords: ["调色板", "令牌", "主色", "CSS 变量", "颜色"],
    },
  },
  {
    id: "typography",
    href: "/docs/typography",
    group: "Foundations",
    en: {
      title: "Typography",
      description: "Geist Sans and Geist Mono type scale.",
      keywords: ["font", "text", "geist", "scale"],
    },
    zh: {
      title: "字体排版",
      description: "Geist Sans 与 Geist Mono 字号体系。",
      keywords: ["字体", "文本", "字号", "排版", "geist"],
    },
  },
  {
    id: "customization",
    href: "/docs/customization",
    group: "Foundations",
    en: {
      title: "Customization",
      description: "Tokens, CSS variables, class merging and composition.",
      keywords: ["customize", "stylesheet", "asChild", "portal", "cn"],
    },
    zh: {
      title: "自定义",
      description: "令牌、CSS 变量、类名合并与组件组合。",
      keywords: ["定制", "样式表", "asChild", "传送门", "cn"],
    },
  },
  {
    id: "accessibility",
    href: "/docs/accessibility",
    group: "Foundations",
    en: {
      title: "Accessibility",
      description: "Keyboard support, focus management, ARIA and contrast.",
      keywords: ["a11y", "keyboard", "screen reader", "focus", "aria"],
    },
    zh: {
      title: "无障碍",
      description: "键盘支持、焦点管理、ARIA 与对比度。",
      keywords: ["无障碍", "键盘", "读屏", "焦点", "aria", "a11y"],
    },
  },
];

const hookItems: BaseSearchItem[] = [
  {
    id: "hooks",
    href: "/docs/hooks",
    group: "Hooks",
    en: {
      title: "Hooks",
      description: "useTheme, useToast, useMediaQuery, useCopyToClipboard and more.",
      keywords: ["useTheme", "useToast", "useMediaQuery", "useCopyToClipboard", "useControllableState"],
    },
    zh: {
      title: "Hooks",
      description: "useTheme、useToast、useMediaQuery、useCopyToClipboard 等。",
      keywords: ["useTheme", "useToast", "useMediaQuery", "useCopyToClipboard", "useControllableState", "钩子"],
    },
  },
];

const moreItems: BaseSearchItem[] = [
  {
    id: "changelog",
    href: "/docs/changelog",
    group: "More",
    en: {
      title: "Changelog",
      description: "Release notes and version history for YLUI.",
      keywords: ["releases", "versions", "updates"],
    },
    zh: {
      title: "更新日志",
      description: "YLUI 的版本发布说明与更新历史。",
      keywords: ["发布", "版本", "更新", "changelog"],
    },
  },
];

function toItems(locale: Locale): SearchItem[] {
  const guides = guideAndFoundationItems.map((item) => ({
    ...(locale === "zh" ? item.zh : item.en),
    href: localizeHref(locale, item.href),
    group: item.group,
  }));
  const components: SearchItem[] = componentMeta.map((item) => ({
    title: item.name,
    description:
      locale === "zh"
        ? getComponentDescriptionZh(item.slug) || item.description
        : item.description,
    href: localizeHref(locale, `/docs/components/${item.slug}`),
    group: "Components",
    keywords: [
      item.name,
      item.category,
      item.phase,
      ...item.keywords,
      ...(locale === "zh" ? ["组件", ...getComponentDescriptionZh(item.slug).split(/[，。、\s]+/)] : []),
    ],
  }));
  const hooks = hookItems.map((item) => ({
    ...(locale === "zh" ? item.zh : item.en),
    href: localizeHref(locale, item.href),
    group: item.group,
  }));
  const more = moreItems.map((item) => ({
    ...(locale === "zh" ? item.zh : item.en),
    href: localizeHref(locale, item.href),
    group: item.group,
  }));
  return [...guides, ...components, ...hooks, ...more];
}

export const searchGroupOrder: SearchItem["group"][] = [
  "Guides",
  "Foundations",
  "Components",
  "Hooks",
  "More",
];

export const searchItems: SearchItem[] = toItems("en");

export function getSearchItems(locale: Locale): SearchItem[] {
  return locale === "en" ? searchItems : toItems(locale);
}
