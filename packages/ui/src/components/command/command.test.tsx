import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "./command.js";
import { renderWithProviders } from "../../test/utils.js";

function CommandPalette({ onSelect }: { onSelect?: (value: string) => void }) {
  return (
    <Command aria-label="Quick actions" className="custom-command">
      <CommandInput placeholder="Type a command…" />
      <CommandList>
        <CommandEmpty>No matching commands.</CommandEmpty>
        <CommandGroup heading="Navigation">
          <CommandItem value="calendar" onSelect={onSelect}>
            Calendar
            <CommandShortcut>G C</CommandShortcut>
          </CommandItem>
          <CommandItem value="docs" onSelect={onSelect}>
            Documentation
          </CommandItem>
          <CommandItem value="disabled" disabled onSelect={onSelect}>
            Disabled action
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Account">
          <CommandItem value="billing" onSelect={onSelect}>
            Billing
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

describe("Command", () => {
  it("renders input, groups and options", () => {
    renderWithProviders(<CommandPalette />);
    expect(screen.getByPlaceholderText("Type a command…")).toHaveClass("yl-command__input");
    expect(screen.getByText("Navigation")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /Calendar/ })).toHaveTextContent("G C");
    expect(document.querySelector(".yl-command")).toHaveClass("custom-command");
  });

  it("filters items as the user types and shows the empty state", async () => {
    const user = userEvent.setup();
    renderWithProviders(<CommandPalette />);
    const input = screen.getByPlaceholderText("Type a command…");
    await user.type(input, "bill");
    await waitFor(() =>
      expect(screen.queryByRole("option", { name: /Calendar/ })).not.toBeInTheDocument(),
    );
    expect(screen.getByRole("option", { name: "Billing" })).toBeInTheDocument();

    await user.clear(input);
    await user.type(input, "zzzzzz");
    expect(await screen.findByText("No matching commands.")).toBeInTheDocument();
  });

  it("selects an item on click", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderWithProviders(<CommandPalette onSelect={onSelect} />);
    await user.click(screen.getByRole("option", { name: /Documentation/ }));
    expect(onSelect).toHaveBeenCalledWith("docs");
  });

  it("selects with the keyboard and skips disabled items", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderWithProviders(<CommandPalette onSelect={onSelect} />);
    const input = screen.getByPlaceholderText("Type a command…");
    await user.click(input);
    await waitFor(() =>
      expect(screen.getByRole("option", { name: /Calendar/ })).toHaveAttribute(
        "data-selected",
        "true",
      ),
    );
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("option", { name: /Documentation/ })).toHaveAttribute(
      "data-selected",
      "true",
    );
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledWith("docs");
  });

  it("does not select disabled items", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderWithProviders(<CommandPalette onSelect={onSelect} />);
    const disabled = screen.getByRole("option", { name: "Disabled action" });
    expect(disabled).toHaveAttribute("aria-disabled", "true");
    await user.click(disabled);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("inherits the dark theme", () => {
    renderWithProviders(<CommandPalette />, { theme: "dark" });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(screen.getByRole("option", { name: /Calendar/ })).toBeInTheDocument();
  });
});
