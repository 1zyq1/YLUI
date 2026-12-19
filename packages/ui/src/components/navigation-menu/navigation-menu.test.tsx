import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./navigation-menu.js";
import { renderWithProviders } from "../../test/utils.js";

function DocsNav({ onDocsClick }: { onDocsClick?: () => void }) {
  return (
    <NavigationMenu aria-label="Main" className="custom-nav">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Platform</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="nav-list">
              <li>
                <NavigationMenuLink href="#analytics">Analytics</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#automation">Automation</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#docs"
            onClick={(event) => {
              event.preventDefault();
              onDocsClick?.();
            }}
          >
            Docs
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

describe("NavigationMenu", () => {
  it("renders navigation links and a trigger", () => {
    renderWithProviders(<DocsNav />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav).toHaveClass("yl-navigation-menu", "custom-nav");
    expect(screen.getByRole("button", { name: "Platform" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "#docs");
  });

  it("opens a flyout on click and shows its links", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DocsNav />);
    const trigger = screen.getByRole("button", { name: "Platform" });
    await user.click(trigger);
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "true"));
    expect(await screen.findByRole("link", { name: "Analytics" })).toHaveAttribute(
      "href",
      "#analytics",
    );
    expect(screen.getByRole("link", { name: "Automation" })).toBeInTheDocument();
  });

  it("closes the flyout with Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DocsNav />);
    const trigger = screen.getByRole("button", { name: "Platform" });
    await user.click(trigger);
    await screen.findByRole("link", { name: "Analytics" });
    await user.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"));
    expect(trigger).toHaveFocus();
  });

  it("opens with the keyboard and moves focus into the flyout", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DocsNav />);
    const trigger = screen.getByRole("button", { name: "Platform" });
    await user.tab();
    expect(trigger).toHaveFocus();
    await user.keyboard("{Enter}");
    await screen.findByRole("link", { name: "Analytics" });
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "true"));
    await user.keyboard("{ArrowDown}");
    await waitFor(() =>
      expect(screen.getByRole("link", { name: "Analytics" })).toHaveFocus(),
    );
  });

  it("activates navigation links", async () => {
    const user = userEvent.setup();
    const onDocsClick = vi.fn();
    renderWithProviders(<DocsNav onDocsClick={onDocsClick} />);
    await user.click(screen.getByRole("link", { name: "Docs" }));
    expect(onDocsClick).toHaveBeenCalledTimes(1);
  });

  it("inherits the dark theme", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DocsNav />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await user.click(screen.getByRole("button", { name: "Platform" }));
    expect(await screen.findByRole("link", { name: "Analytics" })).toBeInTheDocument();
  });
});
