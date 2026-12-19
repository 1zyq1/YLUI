import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "../button/button.js";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "./dropdown-menu.js";
import { renderWithProviders } from "../../test/utils.js";

function Menu({ onEdit, onDelete }: { onEdit?: () => void; onDelete?: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Actions</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Project</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem onSelect={onEdit}>
            Edit <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem disabled>Duplicate</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem defaultChecked>Show archived</DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup defaultValue="main">
          <DropdownMenuRadioItem value="main">main</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="release">release</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuItem variant="destructive" onSelect={onDelete}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

describe("DropdownMenu", () => {
  it("opens on click and renders grouped items in a portal", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Menu />);
    await user.click(screen.getByRole("button", { name: "Actions" }));
    const menu = await screen.findByRole("menu");
    expect(menu).toBeInTheDocument();
    expect(screen.getByText("Project")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: /Edit/ })).toHaveTextContent("⌘E");
    expect(screen.getByRole("menuitemcheckbox", { name: "Show archived" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("menuitemradio", { name: "main" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  it("selects an item, calls onSelect and closes", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    renderWithProviders(<Menu onEdit={onEdit} />);
    await user.click(screen.getByRole("button", { name: "Actions" }));
    await user.click(await screen.findByRole("menuitem", { name: /Edit/ }));
    expect(onEdit).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  });

  it("does not activate disabled items", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Menu />);
    await user.click(screen.getByRole("button", { name: "Actions" }));
    const item = await screen.findByRole("menuitem", { name: "Duplicate" });
    expect(item).toHaveAttribute("aria-disabled", "true");
    await user.click(item);
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("toggles checkbox and radio items", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Menu />);
    const trigger = () => screen.getByRole("button", { name: "Actions" });
    const ensureOpen = async () => {
      if (!screen.queryByRole("menu")) await user.click(trigger());
      await screen.findByRole("menu");
    };

    await ensureOpen();
    await user.click(screen.getByRole("menuitemcheckbox", { name: "Show archived" }));
    await ensureOpen();
    expect(screen.getByRole("menuitemcheckbox", { name: "Show archived" })).toHaveAttribute(
      "aria-checked",
      "false",
    );

    await user.click(screen.getByRole("menuitemradio", { name: "release" }));
    await ensureOpen();
    expect(screen.getByRole("menuitemradio", { name: "release" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("menuitemradio", { name: "main" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });

  it("closes with Escape and supports keyboard navigation", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Menu />);
    const trigger = screen.getByRole("button", { name: "Actions" });
    trigger.focus();
    await user.keyboard("{Enter}");
    await screen.findByRole("menu");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();

    await user.keyboard("{Enter}");
    await screen.findByRole("menu");
    await waitFor(() =>
      expect(screen.getByRole("menuitem", { name: /Edit/ })).toHaveAttribute(
        "data-highlighted",
        "",
      ),
    );
    await user.keyboard("{ArrowDown}");
    await waitFor(() =>
      expect(screen.getByRole("menuitemcheckbox", { name: "Show archived" })).toHaveAttribute(
        "data-highlighted",
        "",
      ),
    );
  });

  it("applies destructive styling and inherits dark theme", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Menu />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await user.click(screen.getByRole("button", { name: "Actions" }));
    const deleteItem = await screen.findByRole("menuitem", { name: "Delete" });
    expect(deleteItem).toHaveAttribute("data-variant", "destructive");
  });
});
