import type { ComponentCategory } from "../component-meta";
import type { SearchItem } from "../search-index";

export type Locale = "en" | "zh";

/** Detect the documentation locale from the current pathname. */
export function localeFromPathname(pathname: string | null | undefined): Locale {
  if (!pathname) return "en";
  return pathname === "/zh" || pathname.startsWith("/zh/") ? "zh" : "en";
}

/** Remove a leading `/zh` prefix to get the locale-neutral path. */
export function stripLocale(pathname: string): string {
  if (pathname === "/zh") return "/";
  if (pathname.startsWith("/zh/")) return pathname.slice(3) || "/";
  return pathname;
}

/** Add the `/zh` prefix for Chinese routes. */
export function localizeHref(locale: Locale, href: string): string {
  if (href.startsWith("http") || href.startsWith("#")) return href;
  if (locale === "en") return href;
  return href === "/" ? "/zh" : `/zh${href.startsWith("/") ? href : `/${href}`}`;
}

/** Path to the same page in the other locale. */
export function alternateLocaleHref(pathname: string): { href: string; target: Locale } {
  const locale = localeFromPathname(pathname);
  return {
    href: localizeHref(locale === "en" ? "zh" : "en", stripLocale(pathname)),
    target: locale === "en" ? "zh" : "en",
  };
}

const en = {
  common: {
    copy: "Copy",
    copied: "Copied",
    copyCode: "Copy code",
    copyInstall: "Copy install command",
    terminal: "Terminal",
    preview: "Preview",
    code: "Code",
    previewMode: "Preview mode",
    previewTheme: "Preview theme",
    lightPreview: "Light preview",
    darkPreview: "Dark preview",
    systemPreview: "System preview",
    packageManager: "Package manager",
    required: "required",
  },
  header: {
    homeLabel: "YLUI home",
    searchAria: "Search documentation",
    searchButton: "Search docs…",
    changeTheme: "Change theme",
    theme: "Theme",
    switchLanguage: "切换到中文",
    languageTarget: "中文",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  themeLabels: { light: "Light", dark: "Dark", system: "System" },
  command: {
    title: "Search YLUI documentation",
    description: "Search guides, foundations and components, then press Enter to open a result.",
    inputPlaceholder: "Search docs and components…",
    label: "Search YLUI documentation",
    empty: "No results found. Try a component name or “theme”.",
    indexed: (count: string) => `${count} results indexed`,
    navigate: "navigate",
    open: "open",
    close: "close",
  },
  nav: {
    docs: "Docs",
    gettingStarted: "Getting Started",
    foundations: "Foundations",
    components: "Components",
    more: "More",
    overview: "Overview",
    hooks: "Hooks",
    changelog: "Changelog",
    docsTitle: "Documentation",
    browseDocs: "Browse docs",
    mobileTitle: "Documentation",
    mobileDesc: "Guides, foundations, components and hooks.",
    sidebarFooter: "YLUI v0.1.0 · React 19",
    sidebarSlogan: "Minimal. Consistent. Beautiful.",
    sidebarAria: "Documentation",
    mobileNavTitle: "Navigation menu",
    mobileNavDesc: "Browse YLUI guides, components and resources.",
    mobileNavAria: "Mobile",
  },
  guideTitles: {
    introduction: "Introduction",
    installation: "Installation",
    quickStart: "Quick Start",
    theming: "Theming",
    colors: "Colors",
    typography: "Typography",
    customization: "Customization",
    accessibility: "Accessibility",
    componentsOverview: "Overview",
  },
  categoryNames: {
    General: "General",
    Forms: "Forms",
    Overlays: "Overlays",
    Navigation: "Navigation",
    "Data Display": "Data Display",
  } as Record<ComponentCategory, string>,
  categoryDescriptions: {
    General: "Building blocks for layout, identity and actions.",
    Forms: "Inputs, selections and date controls with clear validation states.",
    Overlays: "Dialogs, menus and floating surfaces that stay out of the way.",
    Navigation: "Move between views and reveal information progressively.",
    "Data Display": "Present dense data and progress with clarity.",
  } as Record<ComponentCategory, string>,
  groupNames: {
    Guides: "Guides",
    Foundations: "Foundations",
    Components: "Components",
    Hooks: "Hooks",
    More: "More",
  } as Record<SearchItem["group"], string>,
  footer: {
    tagline:
      "Minimal. Consistent. Beautiful. A modern React 19 component library built for teams that care about the details.",
    license: "MIT License",
    documentation: "Documentation",
    components: "Components",
    explore: "Explore",
    allComponents: "All components",
    rights: "All rights reserved.",
    builtWith: "Built with React 19, Next.js and Tailwind CSS. Styled by YLUI itself.",
  },
  componentPage: {
    previewNote:
      "Toggle the preview between light, dark and system themes using the control above. The Code tab contains a complete, copyable example.",
    usage: "Usage",
    variants: "Variants",
    api: "API Reference",
    apiIntro:
      "Props are grouped by component part. Every component forwards refs, merges custom className values and accepts the native attributes of its underlying element.",
    prop: "Prop",
    type: "Type",
    default: "Default",
    description: "Description",
    accessibility: "Accessibility",
    props: (count: number) => `${count} ${count === 1 ? "prop" : "props"}`,
    previous: "Previous",
    next: "Next",
    componentNav: "Component navigation",
  },
};

export type Dictionary = typeof en;

const zh: Dictionary = {
  common: {
    copy: "复制",
    copied: "已复制",
    copyCode: "复制代码",
    copyInstall: "复制安装命令",
    terminal: "终端",
    preview: "预览",
    code: "代码",
    previewMode: "预览模式",
    previewTheme: "预览主题",
    lightPreview: "浅色预览",
    darkPreview: "深色预览",
    systemPreview: "跟随系统预览",
    packageManager: "包管理器",
    required: "必填",
  },
  header: {
    homeLabel: "YLUI 首页",
    searchAria: "搜索文档",
    searchButton: "搜索文档…",
    changeTheme: "切换主题",
    theme: "主题",
    switchLanguage: "Switch to English",
    languageTarget: "EN",
    openMenu: "打开导航菜单",
    closeMenu: "关闭导航菜单",
  },
  themeLabels: { light: "浅色", dark: "深色", system: "跟随系统" },
  command: {
    title: "搜索 YLUI 文档",
    description: "搜索指南、设计基础与组件，按回车打开结果。",
    inputPlaceholder: "搜索文档和组件…",
    label: "搜索 YLUI 文档",
    empty: "没有找到结果，试试组件名称或“主题”。",
    indexed: (count: string) => `已索引 ${count} 条结果`,
    navigate: "切换",
    open: "打开",
    close: "关闭",
  },
  nav: {
    docs: "文档",
    gettingStarted: "开始使用",
    foundations: "设计基础",
    components: "组件",
    more: "更多",
    overview: "概览",
    hooks: "Hooks",
    changelog: "更新日志",
    docsTitle: "文档",
    browseDocs: "浏览文档",
    mobileTitle: "文档",
    mobileDesc: "指南、设计基础、组件与 Hooks。",
    sidebarFooter: "YLUI v0.1.0 · React 19",
    sidebarSlogan: "极简 · 一致 · 优雅",
    sidebarAria: "文档导航",
    mobileNavTitle: "导航菜单",
    mobileNavDesc: "浏览 YLUI 指南、组件与资源。",
    mobileNavAria: "移动端导航",
  },
  guideTitles: {
    introduction: "介绍",
    installation: "安装",
    quickStart: "快速开始",
    theming: "主题",
    colors: "颜色",
    typography: "字体排版",
    customization: "自定义",
    accessibility: "无障碍",
    componentsOverview: "组件概览",
  },
  categoryNames: {
    General: "通用",
    Forms: "表单",
    Overlays: "浮层",
    Navigation: "导航",
    "Data Display": "数据展示",
  },
  categoryDescriptions: {
    General: "用于布局、身份标识与操作的基础构建块。",
    Forms: "具备清晰校验状态的输入、选择与日期控件。",
    Overlays: "不喧宾夺主的对话框、菜单与悬浮面板。",
    Navigation: "在视图之间切换，并逐步展示信息。",
    "Data Display": "清晰呈现密集数据与进度。",
  },
  groupNames: {
    Guides: "指南",
    Foundations: "设计基础",
    Components: "组件",
    Hooks: "Hooks",
    More: "更多",
  },
  footer: {
    tagline: "极简、一致、优雅。为注重细节的团队打造的现代化 React 19 组件库。",
    license: "MIT 许可证",
    documentation: "文档",
    components: "组件",
    explore: "探索",
    allComponents: "全部组件",
    rights: "保留所有权利。",
    builtWith: "基于 React 19、Next.js 与 Tailwind CSS 构建，并由 YLUI 自身提供样式。",
  },
  componentPage: {
    previewNote: "使用上方控件在浅色、深色和跟随系统主题之间切换预览；“代码”标签页提供完整、可复制的示例。",
    usage: "使用说明",
    variants: "变体",
    api: "API 参考",
    apiIntro: "属性按组件部件分组。所有组件都支持 ref 转发、自定义 className 合并，并接受底层元素的原生属性。",
    prop: "属性",
    type: "类型",
    default: "默认值",
    description: "说明",
    accessibility: "无障碍",
    props: (count: number) => `${count} 个属性`,
    previous: "上一个",
    next: "下一个",
    componentNav: "组件导航",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, zh };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** BCP 47 language tag for `<html lang>` and metadata. */
export function htmlLang(locale: Locale): string {
  return locale === "zh" ? "zh-CN" : "en";
}
