import { expect, test } from "@playwright/test";

import { gotoDocs, setSiteTheme, trackErrors } from "./helpers";

test.describe("landing page", () => {
  test("shows the text brand, hero and primary calls to action", async ({ page }) => {
    await gotoDocs(page, "/");
    await expect(page).toHaveTitle(/YLUI/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Minimal\.\s*Consistent\.\s*Beautiful\./ }),
    ).toBeVisible();

    // The project has no logo: the header brand is a text-only link to home.
    const brandLink = page.getByRole("link", { name: "YLUI home" }).first();
    await expect(brandLink).toBeVisible();
    await expect(brandLink).toHaveText(/YLUI/);
    await expect(brandLink.locator("img, svg")).toHaveCount(0);

    await expect(page.getByRole("link", { name: /Start building/ })).toHaveAttribute(
      "href",
      "/docs/quick-start",
    );
    await expect(page.getByRole("link", { name: "Explore components" })).toHaveAttribute(
      "href",
      "/docs/components",
    );
    await expect(page.getByText("npm install ylui").first()).toBeVisible();
  });

  test("does not ship a logo or favicon artwork", async ({ page }) => {
    await gotoDocs(page, "/");
    const iconLinks = await page
      .locator('link[rel*="icon"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    // Only an empty data URI is allowed to suppress the browser's automatic
    // /favicon.ico request; no icon files or logo artwork are shipped.
    expect(iconLinks.every((href) => href === "data:,")).toBe(true);
    await expect(page.locator("footer img, footer svg")).toHaveCount(0);
  });

  test("navigates from the header and footer", async ({ page }) => {
    await gotoDocs(page, "/");
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Components" }).click();
    await expect(page).toHaveURL(/\/docs\/components$/);
    await expect(page.getByRole("heading", { level: 1, name: /building blocks/i })).toBeVisible();

    await page.getByRole("contentinfo").getByRole("link", { name: "Theming" }).first().click();
    await expect(page).toHaveURL(/\/docs\/theming$/);
    await expect(page.getByRole("heading", { level: 1, name: "Theming" })).toBeVisible();
  });

  test("sections render and interactive hero checklist updates progress", async ({ page }) => {
    await gotoDocs(page, "/");
    await expect(page.getByRole("heading", { name: "Considered details, engineered for production." })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Everything you need/ })).toBeVisible();
    await expect(page.getByRole("heading", { name: /From install to interface/ })).toBeVisible();

    const releaseTask = page.getByRole("checkbox", { name: /Tag the first public release/ });
    await expect(releaseTask).toHaveAttribute("aria-checked", "false");
    await releaseTask.click();
    await expect(releaseTask).toHaveAttribute("aria-checked", "true");
    await expect(page.getByText("Ready to ship")).toBeVisible();
    await expect(page.getByText("4 of 4 tasks complete")).toBeVisible();
  });

  test("theme menu switches, persists and resolves system mode without errors", async ({ page }) => {
    const errors = trackErrors(page);
    await gotoDocs(page, "/");
    await page.evaluate(() => window.localStorage.removeItem("ylui-docs-theme"));
    await page.reload({ waitUntil: "networkidle" });

    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "system");
    await page.emulateMedia({ colorScheme: "dark" });
    await expect(html).toHaveAttribute("data-theme-resolved", "dark");

    await setSiteTheme(page, "Dark");
    await expect(html).toHaveAttribute("data-theme", "dark");
    const darkBackground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(darkBackground).toBe("rgb(17, 17, 19)");

    await page.reload({ waitUntil: "networkidle" });
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(html).toHaveAttribute("data-theme-resolved", "dark");

    await setSiteTheme(page, "Light");
    await expect(html).toHaveAttribute("data-theme", "light");
    await page.emulateMedia({ colorScheme: "dark" });
    await expect(html).toHaveAttribute("data-theme-resolved", "light");
    const lightBackground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(lightBackground).toBe("rgb(255, 255, 255)");

    await setSiteTheme(page, "System");
    await expect(html).toHaveAttribute("data-theme-resolved", "dark");
    await page.emulateMedia({ colorScheme: "light" });
    await expect(html).toHaveAttribute("data-theme-resolved", "light");

    // Reset the preference before the next test navigates.
    await page.evaluate(() => window.localStorage.removeItem("ylui-docs-theme"));
    expect(errors).toEqual([]);
  });

  test("applies a stored theme before hydration to prevent a flash", async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem("ylui-docs-theme", "dark");
    });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    // The inline ThemeScript runs before React hydrates, so data-theme is already set.
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("html")).toHaveAttribute("data-theme-resolved", "dark");
    await page.evaluate(() => window.localStorage.removeItem("ylui-docs-theme"));
  });
});
