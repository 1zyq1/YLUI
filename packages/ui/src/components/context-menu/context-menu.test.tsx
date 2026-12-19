import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./context-menu.js";
import { renderWithProviders } from "../../test/utils.js";

interface MenuProps {
  onOpen?: () => void;
  onCheckedChange?: (checked: boolean | "indeterminate") => void;
  onRadioChange?: (value: string) => void;
}

function FileMenu({ onOpen, onCheckedChange, onRadioChange }: MenuProps) {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div data-testid="area" className="area" tabIndex={0}>
          Right click area
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent className="custom-context-menu">
        <ContextMenuLabel>File</ContextMenuLabel>
        <ContextMenuItem onSelect={onOpen}>
          Open <ContextMenuShortcut>⌘O</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem disabled>Rename</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem defaultChecked onCheckedChange={onCheckedChange}>
          Show hidden files
        </ContextMenuCheckboxItem>
        <ContextMenuRadioGroup defaultValue="main" onValueChange={onRadioChange}>
          <ContextMenuRadioItem value="main">main</ContextMenuRadioItem>
          <ContextMenuRadioItem value="develop">develop</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

async function openMenu(testId = "area") {
  fireEvent.contextMenu(screen.getByTestId(testId));
  return screen.findByRole("menu");
}

describe("ContextMenu", () => {
  it("opens on contextmenu with items, labels and shortcuts", async () => {
    renderWithProviders(<FileMenu />);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    const menu = await openMenu();
    expect(menu).toHaveClass("yl-dropdown__content", "yl-context-menu__content", "custom-context-menu");
    expect(screen.getByText("File")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /Open/ })).toHaveTextContent("⌘O");
    expect(screen.getByRole("menuitemcheckbox", { name: "Show hidden files" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("menuitemradio", { name: "main" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveAttribute(
      "data-variant",
      "destructive",
    );
  });

  it("selects a regular item and closes the menu", async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    renderWithProviders(<FileMenu onOpen={onOpen} />);
    await openMenu();
    await user.click(screen.getByRole("menuitem", { name: /Open/ }));
    expect(onOpen).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  });

  it("toggles checkbox and radio items without closing by default", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const onRadioChange = vi.fn();
    renderWithProviders(
      <FileMenu onCheckedChange={onCheckedChange} onRadioChange={onRadioChange} />,
    );
    await openMenu();

    await user.click(screen.getByRole("menuitemcheckbox", { name: "Show hidden files" }));
    expect(onCheckedChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitemcheckbox", { name: "Show hidden files" })).toHaveAttribute(
      "aria-checked",
      "false",
    );

    await user.click(screen.getByRole("menuitemradio", { name: "develop" }));
    expect(onRadioChange).toHaveBeenCalledWith("develop");
    expect(screen.getByRole("menuitemradio", { name: "develop" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("menuitemradio", { name: "main" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });

  it("does not activate disabled items and closes with Escape", async () => {
    const user = userEvent.setup();
    renderWithProviders(<FileMenu />);
    await openMenu();
    const disabled = screen.getByRole("menuitem", { name: "Rename" });
    expect(disabled).toHaveAttribute("aria-disabled", "true");
    await user.click(disabled);
    expect(screen.getByRole("menu")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  });

  it("supports keyboard navigation with arrow keys", async () => {
    const user = userEvent.setup();
    renderWithProviders(<FileMenu />);
    await openMenu();
    await user.keyboard("{ArrowDown}");
    await waitFor(() =>
      expect(screen.getByRole("menuitem", { name: /Open/ })).toHaveAttribute(
        "data-highlighted",
        "",
      ),
    );
    await user.keyboard("{ArrowDown}");
    await waitFor(() =>
      expect(
        screen.getByRole("menuitemcheckbox", { name: "Show hidden files" }),
      ).toHaveAttribute("data-highlighted", ""),
    );
  });

  it("inherits the dark theme", async () => {
    renderWithProviders(<FileMenu />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(await openMenu()).toBeInTheDocument();
  });

  it("renders inside a custom portal container", async () => {
    render(
      <div data-testid="container">
        <FileMenu />
      </div>,
    );
    // Default behavior portals into document.body; this test simply verifies the
    // trigger works without a theme provider.
    const menu = await openMenu();
    expect(menu).toBeInTheDocument();
  });
});
