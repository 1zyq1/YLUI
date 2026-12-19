import { expect, test } from "@playwright/test";

import { gotoDocs } from "./helpers";

test.describe("mobile layout", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("mobile header menu navigates between pages", async ({ page }) => {
    await gotoDocs(page, "/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const menu = page.getByRole("dialog", { name: "Navigation menu" });
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: "Components" }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/\/docs\/components$/);
    await expect(page.getByRole("heading", { level: 1, name: /building blocks/ })).toBeVisible();
  });

  test("mobile docs navigation and component previews stay usable", async ({ page }) => {
    await gotoDocs(page, "/docs/components/dialog");
    await expect(page.getByRole("heading", { level: 1, name: "Dialog" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Edit profile" })).toBeVisible();

    // No horizontal page overflow.
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);

    await page.getByRole("button", { name: "Browse docs" }).click();
    const docsMenu = page.getByRole("dialog", { name: "Documentation" });
    await expect(docsMenu).toBeVisible();
    await docsMenu.getByRole("link", { name: "Button", exact: true }).click();
    await expect(docsMenu).toBeHidden();
    await expect(page).toHaveURL(/\/docs\/components\/button$/);
    await expect(page.getByRole("heading", { level: 1, name: "Button" })).toBeVisible();

    // Preview controls fit in the header on a narrow viewport.
    await expect(page.getByRole("tab", { name: "Preview" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Copy code" }).first()).toBeVisible();
    await page.getByRole("button", { name: "Dark preview" }).click();
    await expect(page.locator(".docs-preview-stage")).toHaveAttribute("data-theme", "dark");

    await page.locator(".docs-preview-content").getByRole("button", { name: "New project" }).click();
    await expect(page.locator(".docs-preview-content")).toContainText("Created 1 project");
  });

  test("mobile theme menu works", async ({ page }) => {
    await gotoDocs(page, "/");
    await page.getByRole("button", { name: /Change theme/ }).click();
    await page.getByRole("menuitemradio", { name: "Dark" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: /Change theme/ }).click();
    await page.getByRole("menuitemradio", { name: "Light" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
});
