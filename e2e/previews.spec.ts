import { expect, test } from "@playwright/test";

import { gotoDocs, trackErrors } from "./helpers";

test.describe("scoped component previews", () => {
  test("preview theme toggle only changes the preview, not the docs site", async ({ page }) => {
    await gotoDocs(page, "/docs/components/button");
    const html = page.locator("html");
    const stage = page.locator(".docs-preview-stage");

    await expect(stage).toHaveAttribute("data-theme", "light");
    await expect
      .poll(() => stage.evaluate((element) => getComputedStyle(element).backgroundColor))
      .toBe("rgb(255, 255, 255)");

    await page.getByRole("button", { name: "Dark preview" }).click();
    await expect(stage).toHaveAttribute("data-theme", "dark");
    // The stage animates its background color, so wait for the transition to settle.
    await expect
      .poll(() => stage.evaluate((element) => getComputedStyle(element).backgroundColor))
      .toBe("rgb(17, 17, 19)");
    await expect(html).toHaveAttribute("data-theme", "system");

    await page.getByRole("button", { name: "System preview" }).click();
    await expect(stage).toHaveAttribute("data-theme", "system");

    await page.getByRole("button", { name: "Light preview" }).click();
    await expect(stage).toHaveAttribute("data-theme", "light");
  });

  test("Button demo increments its counter and Code tab copies the complete source", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const errors = trackErrors(page);
    await gotoDocs(page, "/docs/components/button");

    const preview = page.getByRole("tabpanel", { name: "Preview" });
    await expect(preview.getByText("Created 0 projects in this preview.")).toBeVisible();
    await preview.getByRole("button", { name: "New project" }).click();
    await preview.getByRole("button", { name: "New project" }).click();
    await expect(preview.getByText("Created 2 projects in this preview.")).toBeVisible();
    await preview.getByRole("button", { name: "Deploying" }).click({ force: true });

    await page.getByRole("tab", { name: "Code" }).click();
    await expect(page.getByRole("tabpanel", { name: "Code" })).toBeVisible();
    await expect(preview).toBeHidden();

    await page.getByRole("button", { name: "Copy code" }).first().click();
    await expect(page.getByRole("button", { name: "Copied" }).first()).toBeVisible();
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toContain('import { Button } from "ylui"');
    expect(clipboard).toContain("export function ButtonExample()");
    expect(clipboard.trim().endsWith("}")).toBe(true);
    expect(errors).toEqual([]);

    await page.getByRole("tab", { name: "Preview" }).click();
    await expect(preview).toBeVisible();
  });

  test("Dialog opens as a modal, saves form state, closes with Escape and inherits preview theme", async ({
    page,
  }) => {
    await gotoDocs(page, "/docs/components/dialog");
    const trigger = page.locator(".docs-preview-content").getByRole("button", { name: "Edit profile" });

    // Scoped dark preview: the portal lives inside the stage, so the dialog uses dark tokens.
    await page.getByRole("button", { name: "Dark preview" }).click();
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Edit profile" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveCSS("background-color", "rgb(24, 24, 27)");
    await expect(page.getByLabel("Display name")).toBeFocused();

    await page.getByLabel("Display name").fill("Grace Hopper");
    await dialog.getByRole("button", { name: "Save changes" }).click();
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(page.locator(".docs-preview-content")).toContainText("Signed in as Grace Hopper");

    await trigger.click();
    await expect(page.getByRole("dialog", { name: "Edit profile" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Edit profile" })).toBeHidden();
    await expect(trigger).toBeFocused();

    // Code tab and preview tab preserve the updated demo state while hidden.
    await page.getByRole("tab", { name: "Code" }).click();
    await page.getByRole("tab", { name: "Preview" }).click();
    await expect(page.locator(".docs-preview-content")).toContainText("Signed in as Grace Hopper");
  });

  test("AlertDialog requires an explicit decision", async ({ page }) => {
    await gotoDocs(page, "/docs/components/alert-dialog");
    const preview = page.locator(".docs-preview-content");
    await preview.getByRole("button", { name: "Delete workspace" }).click();
    const dialog = page.getByRole("alertdialog", { name: "Delete workspace?" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Keep workspace" })).toBeFocused();

    await dialog.getByRole("button", { name: "Keep workspace" }).click();
    await expect(dialog).toBeHidden();
    await expect(preview).not.toContainText("Workspace deleted");

    await preview.getByRole("button", { name: "Delete workspace" }).click();
    await page.getByRole("alertdialog").getByRole("button", { name: "Delete workspace" }).click();
    await expect(page.getByRole("alertdialog")).toBeHidden();
    await expect(preview.getByRole("status")).toHaveText("Workspace deleted in this preview");
  });

  test("Select opens, selects an option and closes with Escape", async ({ page }) => {
    await gotoDocs(page, "/docs/components/select");
    const preview = page.locator(".docs-preview-content");
    const trigger = preview.getByRole("combobox", { name: "Framework" });
    await expect(trigger).toHaveText("Next.js");

    await trigger.click();
    await expect(page.getByRole("listbox")).toBeVisible();
    await page.getByRole("option", { name: "SvelteKit" }).click();
    await expect(page.getByRole("listbox")).toBeHidden();
    await expect(trigger).toHaveText("SvelteKit");
    await expect(preview.locator("code")).toHaveText("svelte");

    await trigger.click();
    await page.getByRole("option", { name: "Astro" }).click();
    await expect(trigger).toHaveText("Astro");

    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("Combobox filters options, selects with Enter and clears", async ({ page }) => {
    await gotoDocs(page, "/docs/components/combobox");
    const preview = page.locator(".docs-preview-content");
    const trigger = preview.getByRole("button", { name: "Framework" });
    await expect(trigger).toHaveText("Next.js");

    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Choose an option" });
    await expect(dialog).toBeVisible();
    const search = dialog.getByRole("combobox", { name: "Search frameworks…" });
    await expect(search).toBeFocused();

    await search.fill("svelte");
    await expect(dialog.getByRole("option", { name: /SvelteKit/ })).toBeVisible();
    await expect(dialog.getByRole("option", { name: /Next\.js/ })).toHaveCount(0);
    await page.keyboard.press("Enter");
    await expect(dialog).toBeHidden();
    await expect(trigger).toHaveText("SvelteKit");
    await expect(trigger).toBeFocused();
    await expect(preview).toContainText("Selected: SvelteKit");

    await preview.getByRole("button", { name: "Clear selection" }).click();
    await expect(trigger).toHaveText("Select a framework");
    await expect(preview).toContainText("Selected: None");
  });

  test("DataTable sorts, selects rows and paginates", async ({ page }) => {
    await gotoDocs(page, "/docs/components/data-table");
    const preview = page.locator(".docs-preview-content");
    const rows = preview.locator("tbody tr.yl-data-table__row");

    await expect(rows).toHaveCount(5);
    await expect(preview.getByText("0 of 8 row(s) selected")).toBeVisible();
    await expect(preview.getByText("Showing 1–5 of 8")).toBeVisible();

    await preview.getByRole("button", { name: "Project" }).click();
    await expect(preview.getByRole("columnheader", { name: "Project" })).toHaveAttribute(
      "aria-sort",
      "ascending",
    );
    await expect(rows.first()).toContainText("api-gateway");

    await preview.getByRole("button", { name: "Project" }).click();
    await expect(preview.getByRole("columnheader", { name: "Project" })).toHaveAttribute(
      "aria-sort",
      "descending",
    );
    await expect(rows.first()).toContainText("web-app");

    await preview.getByRole("button", { name: "Project" }).click();
    await expect(preview.getByRole("columnheader", { name: "Project" })).not.toHaveAttribute(
      "aria-sort",
      /.+/,
    );

    await preview.getByRole("checkbox", { name: "Select row dep_8f2a" }).click();
    await expect(preview.getByText("1 of 8 row(s) selected")).toBeVisible();
    await expect(preview.getByRole("checkbox", { name: "Select all rows on this page" })).toHaveAttribute(
      "aria-checked",
      "mixed",
    );

    await preview.getByRole("button", { name: "Page 2" }).click();
    await expect(rows).toHaveCount(3);
    await expect(preview.getByText("Showing 6–8 of 8")).toBeVisible();
    await expect(preview.getByRole("checkbox", { name: "Select row dep_8f2a" })).toHaveCount(0);
    await preview.getByRole("checkbox", { name: "Select all rows on this page" }).click();
    await expect(preview.getByText("4 of 8 row(s) selected")).toBeVisible();
  });

  test("Toast appears in the viewport, can be dismissed and shows action toasts", async ({ page }) => {
    await gotoDocs(page, "/docs/components/toast");
    const preview = page.locator(".docs-preview-content");
    await preview.getByRole("button", { name: "Success toast" }).click();
    const toast = page.locator(".yl-toast").filter({ hasText: "Changes saved" });
    await expect(toast).toBeVisible();
    await expect(toast).toContainText("Your profile is up to date.");
    await toast.getByRole("button", { name: "Dismiss notification" }).click();
    await expect(toast).toHaveCount(0);

    await preview.getByRole("button", { name: "Toast with action" }).click();
    const actionToast = page.locator(".yl-toast").filter({ hasText: "Invitation sent" });
    await expect(actionToast).toBeVisible();
    await actionToast.getByRole("button", { name: "Undo" }).click();
    await expect(actionToast).toHaveCount(0);
  });

  test("Command filters, selects with keyboard and shows the empty state", async ({ page }) => {
    await gotoDocs(page, "/docs/components/command");
    const preview = page.locator(".docs-preview-content");
    const input = preview.getByRole("combobox", { name: "Quick actions" });

    await input.click();
    await input.fill("bill");
    await expect(preview.getByRole("option", { name: /Billing/ })).toBeVisible();
    await expect(preview.getByRole("option", { name: /Calendar/ })).toHaveCount(0);
    await page.keyboard.press("Enter");
    await expect(preview).toContainText("Selected: Billing");

    await input.fill("no-such-command");
    await expect(preview.getByText("No matching commands.")).toBeVisible();

    await input.fill("settings");
    await page.keyboard.press("Enter");
    await expect(preview).toContainText("Selected: Settings");
  });

  test("Command menu (Ctrl+K) searches the whole documentation and navigates", async ({ page }) => {
    await gotoDocs(page, "/");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: "Search YLUI documentation" });
    await expect(dialog).toBeVisible();
    const search = dialog.getByPlaceholder("Search docs and components…");
    await expect(search).toBeFocused();
    await search.fill("datepicker");
    await expect(dialog.getByRole("option", { name: /DatePicker/ })).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/docs\/components\/date-picker$/);
    await expect(dialog).toBeHidden();

    await page.getByRole("button", { name: "Search documentation" }).first().click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("DropdownMenu checkbox, radio and submenu interactions work and stay open", async ({ page }) => {
    await gotoDocs(page, "/docs/components/dropdown-menu");
    const preview = page.locator(".docs-preview-content");
    await preview.getByRole("button", { name: "Project options" }).click();
    const menu = page.getByRole("menu");
    await expect(menu).toBeVisible();

    const archived = menu.getByRole("menuitemcheckbox", { name: "Show archived" });
    await expect(archived).toHaveAttribute("aria-checked", "true");
    await archived.click();
    await expect(archived).toHaveAttribute("aria-checked", "false");
    await expect(menu).toBeVisible();

    await menu.getByRole("menuitemradio", { name: "Last updated" }).click();
    await expect(menu.getByRole("menuitemradio", { name: "Last updated" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await expect(preview).toContainText("Sort: updated");
    await expect(preview).toContainText("Archived: hidden");

    await menu.getByRole("menuitem", { name: "Settings" }).click();
    await expect(menu).toBeHidden();
    await expect(preview).toContainText("Opened settings");
  });

  test("ContextMenu opens on right-click and toggles options", async ({ page }) => {
    await gotoDocs(page, "/docs/components/context-menu");
    const preview = page.locator(".docs-preview-content");
    await preview.getByText("Right-click anywhere here", { exact: true }).click({ button: "right" });
    const menu = page.getByRole("menu");
    await expect(menu).toBeVisible();
    await menu.getByRole("menuitemcheckbox", { name: "Show hidden files" }).click();
    await expect(menu).toBeVisible();
    await menu.getByRole("menuitemradio", { name: "List" }).click();
    await expect(menu.getByRole("menuitemradio", { name: "List" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await expect(preview).toContainText("View: list");
    await expect(preview).toContainText("Hidden files: shown");
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  });

  test("NavigationMenu opens a flyout with links", async ({ page }) => {
    await gotoDocs(page, "/docs/components/navigation-menu");
    const preview = page.locator(".docs-preview-content");
    const trigger = preview.getByRole("button", { name: "Product" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(preview.getByRole("link", { name: /Components/ })).toBeVisible();
    await expect(preview.getByRole("link", { name: /Design tokens/ })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("Calendar and DatePicker update selected values", async ({ page }) => {
    await gotoDocs(page, "/docs/components/calendar");
    const calendar = page.locator(".docs-preview-content");
    await calendar.getByRole("button", { name: /Thursday, January 15, 2026/ }).click();
    await calendar.getByRole("button", { name: /Monday, January 19, 2026/ }).click();
    await expect(calendar.locator(".yl-calendar__footer")).toContainText("Jan 19, 2026");

    await gotoDocs(page, "/docs/components/date-picker");
    const preview = page.locator(".docs-preview-content");
    const start = preview.getByRole("button", { name: "Start date" });
    await expect(start).toHaveText("Jan 15, 2026");
    await start.click();
    await page.getByRole("dialog").getByRole("button", { name: /Tuesday, January 20, 2026/ }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(start).toHaveText("Jan 20, 2026");
    await expect(preview).toContainText("Jan 20, 2026");
  });

  test("Tabs, Accordion, Pagination, Slider and Progress demos respond to interaction", async ({ page }) => {
    await gotoDocs(page, "/docs/components/tabs");
    let preview = page.locator(".docs-preview-content");
    await preview.getByRole("tab", { name: /Members/ }).click();
    await expect(preview.getByRole("tabpanel")).toContainText("Ada Lovelace");

    await gotoDocs(page, "/docs/components/accordion");
    preview = page.locator(".docs-preview-content");
    await preview.getByRole("button", { name: /Tailwind CSS/ }).click();
    await expect(preview.getByText(/Import ylui\/styles\.css once/)).toBeVisible();

    await gotoDocs(page, "/docs/components/pagination");
    preview = page.locator(".docs-preview-content");
    await preview.getByRole("button", { name: "Page 5" }).click();
    await expect(preview.getByText(/Showing page/)).toContainText("5");

    await gotoDocs(page, "/docs/components/slider");
    preview = page.locator(".docs-preview-content");
    await preview.getByRole("slider", { name: "Volume" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(preview).toContainText("65%");

    await gotoDocs(page, "/docs/components/progress");
    preview = page.locator(".docs-preview-content");
    await preview.getByRole("button", { name: "Advance 20%" }).click();
    await expect(preview.getByRole("progressbar", { name: "Project setup progress" })).toHaveAttribute(
      "aria-valuenow",
      "55",
    );
  });

  test("Theming customizer updates the preview and generated CSS live", async ({ page }) => {
    await gotoDocs(page, "/docs/theming");
    const customizer = page.locator(".docs-preview-stage").filter({ hasText: "New workspace" });
    await customizer.scrollIntoViewIfNeeded();
    const stage = page.locator(".docs-preview-stage").filter({ hasText: "New workspace" });
    await expect(stage).toHaveAttribute("data-theme", "light");

    await page.getByRole("button", { name: "Blue", exact: true }).click();
    await page
      .locator('[role="group"][aria-label="Preview mode"]')
      .getByRole("button", { name: "Dark" })
      .click();
    await expect(stage).toHaveAttribute("data-theme", "dark");
    const primary = await stage.evaluate((element) =>
      getComputedStyle(element).getPropertyValue("--yl-primary").trim(),
    );
    expect(primary).toBe("#60a5fa");

    const generated = await page
      .locator(".docs-code")
      .filter({ hasText: "Generated by YLUI createThemeCSS()" })
      .innerText();
    expect(generated).toContain("--yl-primary: light-dark(#2563eb, #60a5fa);");
    expect(generated).toContain("--yl-primary-soft:");
    await expect(stage.getByRole("button", { name: "Create workspace" })).toBeVisible();
  });

  test("Light/Dark preview toggle works on a complex page (DataTable) without layout errors", async ({
    page,
  }) => {
    await gotoDocs(page, "/docs/components/data-table");
    await page.getByRole("button", { name: "Dark preview" }).click();
    const stage = page.locator(".docs-preview-stage");
    await expect(stage).toHaveAttribute("data-theme", "dark");
    await expect(stage).toHaveCSS("background-color", "rgb(17, 17, 19)");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
