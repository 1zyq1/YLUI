import { expect, test } from "@playwright/test";

import { gotoDocs, trackErrors } from "./helpers";

const components: [slug: string, name: string][] = [
  ["button", "Button"],
  ["badge", "Badge"],
  ["avatar", "Avatar"],
  ["separator", "Separator"],
  ["skeleton", "Skeleton"],
  ["card", "Card"],
  ["input", "Input"],
  ["textarea", "Textarea"],
  ["label", "Label"],
  ["checkbox", "Checkbox"],
  ["switch", "Switch"],
  ["radio-group", "RadioGroup"],
  ["select", "Select"],
  ["combobox", "Combobox"],
  ["date-picker", "DatePicker"],
  ["calendar", "Calendar"],
  ["slider", "Slider"],
  ["dialog", "Dialog"],
  ["alert-dialog", "AlertDialog"],
  ["dropdown-menu", "DropdownMenu"],
  ["popover", "Popover"],
  ["tooltip", "Tooltip"],
  ["toast", "Toast"],
  ["context-menu", "ContextMenu"],
  ["tabs", "Tabs"],
  ["accordion", "Accordion"],
  ["command", "Command"],
  ["navigation-menu", "NavigationMenu"],
  ["pagination", "Pagination"],
  ["data-table", "DataTable"],
  ["progress", "Progress"],
  ["scroll-area", "ScrollArea"],
];

test.describe("component documentation pages", () => {
  for (const [slug, name] of components) {
    test(`${name} renders a live preview, complete code, API table and accessibility notes`, async ({
      page,
    }) => {
      const errors = trackErrors(page);
      await gotoDocs(page, `/docs/components/${slug}`);

      await expect(page).toHaveTitle(`${name} · YLUI`);
      await expect(page.getByRole("heading", { level: 1, name, exact: true })).toBeVisible();

      const previewTab = page.getByRole("tab", { name: "Preview" });
      await expect(previewTab).toHaveAttribute("aria-selected", "true");
      await expect(page.getByRole("tabpanel", { name: "Preview" })).toBeVisible();
      await expect(page.locator(".docs-preview-stage").first()).toBeVisible();

      await expect(page.getByRole("heading", { name: "Usage", exact: true })).toBeVisible();
      await expect(page.getByRole("heading", { name: "API Reference", exact: true })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Accessibility", exact: true })).toBeVisible();
      await expect(page.getByRole("columnheader", { name: "Prop" }).first()).toBeVisible();
      await expect(page.getByRole("columnheader", { name: "Type" }).first()).toBeVisible();

      await page.getByRole("tab", { name: "Code" }).click();
      await expect(page.getByRole("tab", { name: "Code" })).toHaveAttribute("aria-selected", "true");
      const codePanel = page.getByRole("tabpanel", { name: "Code" });
      await expect(codePanel).toBeVisible();
      await expect(codePanel.locator("pre code")).not.toBeEmpty();
      await expect(page.getByRole("button", { name: "Copy code" }).first()).toBeVisible();

      expect(errors, `runtime errors on /docs/components/${slug}`).toEqual([]);
    });
  }
});

test("the docs sidebar navigates between guides, hooks and changelog", async ({ page }) => {
  await gotoDocs(page, "/docs");
  const sidebar = page.locator("aside").first();
  await expect(sidebar.getByRole("link", { name: "Introduction" })).toHaveAttribute("aria-current", "page");

  await sidebar.getByRole("link", { name: "Hooks", exact: true }).click();
  await expect(page).toHaveURL(/\/docs\/hooks$/);
  await expect(page.getByRole("heading", { level: 1, name: "Hooks" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "useTheme", exact: true })).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "useCopyToClipboard", exact: true }),
  ).toBeVisible();

  await sidebar.getByRole("link", { name: "Changelog" }).click();
  await expect(page).toHaveURL(/\/docs\/changelog$/);
  await expect(page.getByRole("heading", { level: 1, name: "Changelog" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /v0\.1\.0/ })).toBeVisible();
});

test("all primary guides are reachable and return expected content", async ({ page }) => {
  const guides: [path: string, heading: string, text: string | RegExp][] = [
    ["/docs", "A design system disguised as a component library.", "What is YLUI?"],
    ["/docs/installation", "Installation", "Import the stylesheet once"],
    ["/docs/quick-start", "Quick Start", "Build with components"],
    ["/docs/theming", "Theming", "How theming works"],
    ["/docs/colors", "Colors", "Semantic tokens"],
    ["/docs/typography", "Typography", "Type scale"],
    ["/docs/customization", "Customization", "Composing with asChild"],
    ["/docs/accessibility", "Accessibility", "Keyboard interactions"],
  ];

  for (const [path, heading, text] of guides) {
    await gotoDocs(page, path);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    await expect(page.getByRole("heading", { name: text as string }).first()).toBeVisible();
  }
});

test("unknown component slugs return the not-found page", async ({ page }) => {
  const response = await page.goto("/docs/components/not-a-real-component");
  expect(response?.status()).toBe(404);
});
