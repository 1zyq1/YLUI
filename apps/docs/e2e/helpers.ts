import { expect, type Page } from "@playwright/test";

/** Collect runtime errors so tests can assert the docs stay console-clean. */
export function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  return errors;
}

/** Select an option in the documentation header theme menu. */
export async function setSiteTheme(page: Page, label: "Light" | "Dark" | "System") {
  await page.getByRole("button", { name: /Change theme/ }).click();
  await page.getByRole("menuitemradio", { name: label }).click();
  await expect(page.getByRole("menu")).toHaveCount(0);
}

export async function gotoDocs(page: Page, path: string) {
  await page.goto(path, { waitUntil: "networkidle" });
}
