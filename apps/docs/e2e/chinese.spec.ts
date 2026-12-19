import { expect, test } from "@playwright/test";

import { gotoDocs, trackErrors } from "./helpers";

const components: [slug: string, name: string][] = [
  ["button", "Button"], ["badge", "Badge"], ["avatar", "Avatar"], ["separator", "Separator"],
  ["skeleton", "Skeleton"], ["card", "Card"], ["input", "Input"], ["textarea", "Textarea"],
  ["label", "Label"], ["checkbox", "Checkbox"], ["switch", "Switch"], ["radio-group", "RadioGroup"],
  ["select", "Select"], ["combobox", "Combobox"], ["date-picker", "DatePicker"], ["calendar", "Calendar"],
  ["slider", "Slider"], ["dialog", "Dialog"], ["alert-dialog", "AlertDialog"], ["dropdown-menu", "DropdownMenu"],
  ["popover", "Popover"], ["tooltip", "Tooltip"], ["toast", "Toast"], ["context-menu", "ContextMenu"],
  ["tabs", "Tabs"], ["accordion", "Accordion"], ["command", "Command"], ["navigation-menu", "NavigationMenu"],
  ["pagination", "Pagination"], ["data-table", "DataTable"], ["progress", "Progress"], ["scroll-area", "ScrollArea"],
];

test.describe("中文界面与中文文档", () => {
  test("中文首页、导航与可交互演示均为中文", async ({ page }) => {
    const errors = trackErrors(page);
    await gotoDocs(page, "/zh");
    await expect(page).toHaveTitle("YLUI — 极简、一致、优雅的 React 组件库");
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
    await expect(
      page.getByRole("heading", { level: 1, name: /极简设计。\s*始终一致。\s*优雅体验。/ }),
    ).toBeVisible();

    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const label of ["文档", "组件", "Hooks", "更新日志"]) {
      await expect(nav.getByRole("link", { name: label })).toBeVisible();
    }
    await expect(nav.getByRole("link", { name: "文档" })).toHaveAttribute("href", "/zh/docs");
    await expect(page.getByRole("link", { name: "YLUI 首页" }).first()).toHaveText(/YLUI/);
    await expect(page.getByText("npm install ylui").first()).toBeVisible();

    // The localized hero checklist updates from English-free Chinese copy.
    const releaseTask = page.getByRole("checkbox", { name: /创建首个公开版本/ });
    await expect(releaseTask).toHaveAttribute("aria-checked", "false");
    await releaseTask.click();
    await expect(page.getByText("可以发布")).toBeVisible();
    await expect(page.getByText("已完成 4 / 4 项任务")).toBeVisible();

    // Locale switch points to the equivalent English page.
    await expect(page.getByRole("link", { name: "Switch to English" })).toHaveAttribute("href", "/");
    expect(errors).toEqual([]);
  });

  test("可以在中英文文档之间切换，并保留当前页面", async ({ page }) => {
    await gotoDocs(page, "/docs/components/button");
    await expect(page.getByRole("tab", { name: "Preview" })).toBeVisible();

    await page.getByRole("link", { name: "切换到中文" }).click();
    await expect(page).toHaveURL(/\/zh\/docs\/components\/button$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
    await expect(page.getByRole("heading", { level: 1, name: "Button", exact: true })).toBeVisible();
    await expect(page.getByRole("tab", { name: "预览" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tab", { name: "代码" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "使用说明" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "变体" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "API 参考" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "无障碍" })).toBeVisible();
    await expect(page.getByRole("columnheader", { name: "属性" }).first()).toBeVisible();
    await expect(page.getByText("按钮用于触发操作。").first()).toBeVisible();

    // Language switch on the Chinese page returns to the English equivalent.
    await page.getByRole("link", { name: "Switch to English" }).click();
    await expect(page).toHaveURL(/\/docs\/components\/button$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("tab", { name: "Preview" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Usage" })).toBeVisible();
    await expect(page.getByRole("columnheader", { name: "Prop" }).first()).toBeVisible();
  });

  test("中文组件页的预览标签、代码复制与交互保持完整", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await gotoDocs(page, "/zh/docs/components/dialog");
    await expect(page.getByText("具备遮罩、焦点陷阱与 Escape 处理的无障碍模态对话框。")).toBeVisible();

    const preview = page.getByRole("tabpanel", { name: "预览" });
    await expect(preview).toBeVisible();
    await preview.getByRole("button", { name: "Edit profile" }).click();
    const dialog = page.getByRole("dialog", { name: "Edit profile" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Close dialog" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    await page.getByRole("tab", { name: "代码" }).click();
    const codePanel = page.getByRole("tabpanel", { name: "代码" });
    await expect(codePanel).toBeVisible();
    await page.getByRole("button", { name: "复制代码" }).first().click();
    await expect(page.getByRole("button", { name: "已复制" }).first()).toBeVisible();
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toContain('import { useState } from "react"');
  });

  test("中文全站搜索（Ctrl+K）可跳转到中文页面", async ({ page }) => {
    await gotoDocs(page, "/zh");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: "搜索 YLUI 文档" });
    await expect(dialog).toBeVisible();
    const search = dialog.getByPlaceholder("搜索文档和组件…");
    await expect(search).toBeFocused();
    await search.fill("datepicker");
    await expect(dialog.getByRole("option", { name: /DatePicker/ })).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/zh\/docs\/components\/date-picker$/);
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("heading", { level: 1, name: "DatePicker" })).toBeVisible();
  });

  test("中文侧边栏、Hooks 演示与主题定制器均正常工作", async ({ page }) => {
    const errors = trackErrors(page);
    await gotoDocs(page, "/zh/docs");
    const sidebar = page.locator("aside").first();
    await expect(sidebar.getByRole("link", { name: "介绍" })).toHaveAttribute("aria-current", "page");
    await sidebar.getByRole("link", { name: "安装" }).click();
    await expect(page).toHaveURL(/\/zh\/docs\/installation$/);
    await expect(page.getByRole("heading", { level: 1, name: "安装" })).toBeVisible();
    await expect(page.getByText("引入一次样式表")).toBeVisible();

    await gotoDocs(page, "/zh/docs/hooks");
    await expect(page.getByRole("heading", { level: 1, name: "Hooks" })).toBeVisible();
    await expect(page.getByText("在任意客户端组件中读取并更新当前主题。")).toBeVisible();
    await page.getByRole("button", { name: "显示成功通知" }).click();
    await expect(page.locator(".yl-toast").filter({ hasText: "Hooks 已内置" })).toBeVisible();
    await page.getByRole("button", { name: "加一" }).click();
    await expect(page.locator("output")).toHaveText("1");

    await gotoDocs(page, "/zh/docs/theming");
    const stage = page.locator(".docs-preview-stage").filter({ hasText: "新建工作区" });
    await stage.scrollIntoViewIfNeeded();
    await expect(stage).toBeVisible();
    await page.getByRole("button", { name: "Blue", exact: true }).click();
    await page
      .locator('[role="group"][aria-label="预览模式"]')
      .getByRole("button", { name: "深色" })
      .click();
    await expect(stage).toHaveAttribute("data-theme", "dark");
    const generated = await page
      .locator(".docs-code")
      .filter({ hasText: "Generated by YLUI createThemeCSS()" })
      .innerText();
    expect(generated).toContain("--yl-primary: light-dark(#2563eb, #60a5fa);");
    expect(errors).toEqual([]);
  });

  test("中文指南与更新日志页面可访问", async ({ page }) => {
    const pages: [path: string, heading: string][] = [
      ["/zh/docs/quick-start", "快速开始"],
      ["/zh/docs/colors", "颜色"],
      ["/zh/docs/typography", "字体排版"],
      ["/zh/docs/customization", "自定义"],
      ["/zh/docs/accessibility", "无障碍"],
      ["/zh/docs/components", "32 个构建块，一套设计语言。"],
      ["/zh/docs/changelog", "更新日志"],
    ];
    for (const [path, heading] of pages) {
      await gotoDocs(page, path);
      await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    }
    await gotoDocs(page, "/zh/docs/changelog");
    await expect(page.getByRole("heading", { name: /v0\.1\.0/ })).toBeVisible();
  });

  test("全部 32 个中文组件文档页均可访问", async ({ page }) => {
    test.setTimeout(120_000);
    for (const [slug, name] of components) {
      await gotoDocs(page, `/zh/docs/components/${slug}`);
      await expect(page.getByRole("heading", { level: 1, name, exact: true })).toBeVisible();
      await expect(page.getByRole("tab", { name: "预览" })).toHaveAttribute("aria-selected", "true");
      await expect(page.getByRole("heading", { name: "使用说明" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "API 参考" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "无障碍" })).toBeVisible();
    }
  });

  test("中文 404 页面保持中文", async ({ page }) => {
    const response = await page.goto("/zh/docs/components/not-a-real-component");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "页面不存在" })).toBeVisible();
  });
});
